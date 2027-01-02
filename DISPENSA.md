# Dispensa del corso

Generata da `fonti/dispensa.py` a partire dalle lezioni scritte: non si modifica a mano.
Contiene tutto ciò che è già stato spiegato, giorno per giorno, con le citazioni e le fonti. L’indice per concetto è in `CONTENT-MAP.md`; il programma fisso è in `PROGRAMMA.md`.
Lezioni presenti: 84. La settimana 31 è il campione scritto in anticipo.

## Settimana 1

### Giorno 1: Project, frame rate, import and bins

#### Where you are

You are about to make a 30-second video about making coffee. Before any creative choice you prepare the ground: what the camera records, where the files live, and what rhythm the project runs at. Everything on the next five days sits on these three things.

#### 1. Theory, and why

**A project links to your files**

> A project holds the timelines and clips that “link to the media on your hard drives.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “DaVinci Resolve is completely non-destructive; it simply links to the unaltered files” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The video does not move into the project. Resolve keeps the location of each file and your decisions about it. From this one idea follow three things you never need to memorise separately: put the files in their final folder before importing, do not move or rename them afterwards, and keep the media as well as the project.

**Frame rate is fixed early**

> “Click Change to have the settings in DaVinci Resolve match the frame rate of the incoming clips.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “You can't change this project setting after importing your media.” (Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1)

In plain words: The timeline frame rate is the number of pictures per second of your video. Resolve asks about it when the first media arrives, so you decide before that moment. The same article adds that since version 16 an individual timeline can be given a different frame rate, but the clean habit is to choose correctly at the start.

**What happens to a clip with a different frame rate**

> “they will play back at the project frame rate by skipping or duplicating frames by default.” (Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1)

In plain words: A 25 fps timeline shows 25 pictures each second. A 30 fps clip offers 30, so 5 have no place and are skipped. That is why you shoot at the same frame rate as your timeline. Try it in the frame rate simulator of the Tools page.

**Shutter speed and motion blur**

> Summary: A 180 degree shutter, the standard in cinema, keeps the shutter open for half of each frame's duration. Much longer exposure makes motion smeared; much shorter makes it stuttered. (RED Digital Cinema, shutter angle tutorial)

In plain words: At 25 fps one frame lasts 1/25 s, and half of it is 1/50 s. The small blur joins each picture to the next one. This is where "1/50 at 25 fps" comes from: it is arithmetic on a convention, not a number to learn by heart.

**Lamps can flicker**

> Summary: With 50 Hz mains many artificial lights pulse 100 times per second. A flicker-free exposure captures a whole number of those pulses. (RED Digital Cinema, flicker-free video tutorial)

In plain words: 1/50 s lasts exactly two pulses, so every frame collects the same amount of light. In a kitchen with lamps this is a second reason for 1/50. The source adds that you should always check with a test recording.

**White balance**

> White Balance “Corrects the tone effect of the ambient light condition to record a neutral white subject in white.” (Sony α6100 (ILCE-6100) Help Guide)

> Auto “automatically detects the light source and adjusts the color tones.” Custom “Memorizes the basic white color under the light conditions for the shooting environment.” (Sony α6100 (ILCE-6100) Help Guide)

In plain words: Light has a color: a warm lamp makes a white cup look orange. White balance tells the camera what should count as white. With Auto the camera makes that decision; with Custom you measure it once from your own scene.

**Creative Style**

> Summary: Contrast: higher values increase the difference between light and shadow. Saturation: higher values make colors more vivid, lower values more muted. Sharpness: higher values accentuate contours, lower values soften them. (Sony α6100 Help Guide, Creative Style)

In plain words: These three act on the picture inside the camera, before the file is written. Lowering them gives you a file with a gentler look, so that the stronger look is chosen later in Resolve. Sony does not prescribe any values.

**Recording format and card**

> “30p 100M/ 25p 100M Approx. 100 Mbps Records movies in 3840×2160 (30p/25p).” (Sony α6100 (ILCE-6100) Help Guide)

> The 100 Mbps modes need an “SDHC/SDXC card (U3).” “Format the memory card using this product.” (Sony α6100 (ILCE-6100) Help Guide)

In plain words: 100 Mbps means 100 megabits each second. There are 8 bits in a byte, so it is 12.5 megabytes per second, or 750 MB per minute. Formatting erases the card: copy your files first.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Start a project | In the Project Manager click New Project, type a name, click Create | Manufacturer |
| Organise the Media Pool | Bins work like folders for clips. Every project starts with a Master bin | Manufacturer |
| Timeline frame rate | Set 25 before you import | Industry article |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Camera: NTSC/PAL Selector on PAL so that 25p is offered. The camera may ask to format the card.
2. Camera: XAVC S 4K, 25p 100M, manual movie mode, 1/50.
3. Project Settings (gear icon, bottom right), Master Settings: timeline resolution 3840 x 2160 or 1920 x 1080, timeline frame rate 25, Save.
4. Media page: right-click the Media Pool, New Bin: VIDEO, AUDIO, MUSIC, TIMELINES.
5. Select VIDEO and drag your clips from Media Storage into it. Save with Ctrl+S or Cmd+S.

Not verified: craft habits

- Folders: YYYY-MM-DD_coffee containing 01_video, 02_audio, 03_export.
- Copy the card to the computer and make a second copy before editing.
- My suggestion for Creative Style: Standard with contrast -1, saturation -1, sharpness -3. These values are mine, not Sony's.
- Use a custom white balance rather than Auto, so that the color cannot shift while you record.

#### 3. Practice

Shoot 10 clips of about 10 seconds while making coffee: the room, hands, the moka pot, the flame, pouring, the cup, the first sip. Then create the folders, the project and the bins, and import.

Done when: all 10 clips are in the VIDEO bin, the project is at 25 fps and no clip is offline.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why does a 30 fps clip cause a problem in a 25 fps timeline?
- Why is a project file alone not enough to reopen your work on another computer?
- Where does the number 1/50 come from?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1
- RED Digital Cinema, shutter angle tutorial
- RED Digital Cinema, flicker-free video tutorial
- Sony α6100 (ILCE-6100) Help Guide
- Sony α6100 Help Guide, Creative Style

#### Lab for this day

### Giorno 2: Edit page: your first cut

#### Where you are

Yesterday you organised the material. Today you choose from it. Ten raw clips contain waiting, mistakes and repeats. Editing decides what the viewer sees and in what order.

#### 1. Theory, and why

**Order creates meaning**

> Summary: The Kuleshov effect: the same shot of an actor is read as a different emotion depending on the shots placed around it. (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: The viewer connects neighbouring shots. So you are not only collecting nice pictures: the order itself tells something. A face followed by a cup of coffee reads differently from a face followed by an alarm clock.

**Editing never cuts your file**

> “DaVinci Resolve is completely non-destructive; it simply links to the unaltered files” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A cut in the timeline is an instruction: play this file from here to there. You can try anything, because the recording on disk stays whole.

**In and Out points**

> “Press the I key to mark an In point.” “press O to mark an Out point.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A raw clip has a start where you are getting ready, a useful middle and an end. Marking the middle first means that only the useful part reaches the timeline.

**Three ways to add a clip**

> “Append at End adds new clips after the last clip in the timeline, regardless of where the playhead is located” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Insert adds the clip to the timeline at the location of the playhead.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Overwrite covers up a clip (or part of a clip) in your timeline using the new clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Ask one question: must the later clips stay where they are? Append adds the next event of the story. Insert adds something in the middle and makes room for it. Overwrite replaces a stretch without moving what follows, which is useful when music is already in place.

**Closing gaps**

> “This type of deletion is often called a ripple delete because the change ripples through the rest of the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A plain delete leaves a hole where the clip was. A ripple delete removes the clip and pulls the following material to close the hole. The name describes exactly that wave moving down the timeline.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Mark In / Out | I / O | Manufacturer |
| Insert | F9 | Manufacturer |
| Overwrite | F10 | Manufacturer |
| Ripple Delete | Shift+Backspace (Windows), Shift+Delete (Mac) | Manufacturer |
| Blade mode | Splits clips into sections | Manufacturer |
| Snapping on or off | N | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Edit page. Select the TIMELINES bin, create a new timeline (Ctrl+N or Cmd+N) named coffee_v01.
2. Double-click a clip to open it in the Source viewer, play it, mark In and Out, then drag it to the timeline or use Append.
3. Return to the pointer with A; B selects the Blade. On a Mac or laptop the F keys may need Fn.

Not verified: craft habits

- A simple order for a first story: where we are (wide shot), what happens (medium), detail (close-up), result.
- Keep a shot because it serves the story, not because it was hard to film.
- Check for unwanted black gaps before exporting.

#### 3. Practice

Build a first assembly of the coffee clips, 45 to 60 seconds, with an In and an Out on every clip.

Done when: the story is understandable with the sound muted and there are no unwanted gaps.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Your music is already placed and you want to swap one shot. Which command, and why?
- Why can you cut a clip as often as you like without risk?
- Give an example of two shots that change meaning when you swap their order.

#### Sources for this day

- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

### Giorno 3: Trimming and pacing

#### Where you are

The story is complete but probably slow. Today you work on timing: how long each shot stays, and where exactly it gives way to the next.

#### 1. Theory, and why

**Rhythm and pace**

> Rhythm: “The perceived rate and regularity of sounds, series of shots, and movements within the shots.” (Yale Film Analysis guide, editing)

> “I mean the pace of the finished film, how the edits speed up or slow down to serve the story” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: Rhythm is something the viewer perceives. It comes from shot lengths, from sounds and from movement inside the picture, all together. The textbook ties it to the story: faster or slower is chosen for what you are telling.

**How long should a shot stay?**

> “there's a scientific term for how long it takes us to register visual information: the content curve.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> “A relatively simple shot of a child's smile might have a very short content curve.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: There is no correct number of seconds. A shot with one simple thing is read quickly; a wide view of a full kitchen takes longer. So ask: has the viewer had time to read this picture?

**Cutting on action**

> “the trick is to end one shot in the middle of an action” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> “Our eyes are drawn to the action on screen and not the cut itself.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: Start a movement in one shot and finish it in the next. Attention follows the hand or the cup, so the change of picture draws less notice. It belongs to continuity editing.

**Continuity and the 30 degree rule**

> Continuity editing: “A system of cutting to maintain continuous and clear narrative action.” (Yale Film Analysis guide, editing)

> Summary: If the camera moves less than 30 degrees between two shots, the edit jumps abruptly. Move it more than 30 degrees, staying on one side of the action. (Purdue University course notes, montage and continuity)

In plain words: Two views of the same subject that are almost equal look like one picture that jumped. A clearly different angle reads as a new point of view. You apply this while filming: it cannot be repaired completely in the edit.

**Judging a cut: Murch's Rule of Six**

> Summary: Criteria and weights: emotion 51%, story 23%, rhythm 10%, eye-trace 7%, two-dimensional plane of the screen 5%, three-dimensional space 4%. If something must be sacrificed, give up from the bottom of the list first. (Walter Murch, Rule of Six (University of Texas course page summarising the book))

In plain words: Eye-trace means where the viewer is looking when the cut arrives. Murch's point is a priority: a cut that keeps the feeling and the story is preferred to a geometrically perfect one that loses them. This is one editor's theory, very well known, not a technical rule.

**Ripple and roll trims**

> Summary: A ripple trim changes only the selected side of a cut and shifts the clips after it, so the total duration changes. A roll trim moves the end of one clip and the start of the next together, so the total stays the same. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “In the toolbar, click the Trim edit mode button or press T.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Trimming moves where a clip starts or ends. Ripple moves the whole queue behind. Roll only moves the border between two neighbours. So to shorten a video you need ripple; to change the moment of a cut without touching the length you need roll.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Trim edit mode | T: trims ripple instead of leaving gaps | Manufacturer |
| Playback keys (listed for the cut page) | J backward, K stop, L forward | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate coffee_v01 (right-click it in the Media Pool, Duplicate Timeline) and name it coffee_v02.
2. In Trim mode drag one side of a cut for a ripple trim, or the middle of the cut for a roll. A returns to the pointer.
3. Left and right arrows move one frame; up and down jump between cuts.

Not verified: craft habits

- Starting points for length: wide 2 to 4 s, close-up 1 to 2 s. Adjust by watching.
- Watch the whole video without stopping after each round of changes.

#### 3. Practice

Trim coffee_v02 to 30 seconds with at least two cuts on action.

Done when: the video lasts 30 seconds (750 frames at 25 fps) and you can say why each shot is there.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Your video is 34 s and must be 30 s. Which trim helps, and why does the other not?
- Why does a shot of a full table need longer than a shot of a cup?
- Name the first two criteria of Murch and explain why they come first in his theory.

#### Sources for this day

- Yale Film Analysis guide, editing
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Purdue University course notes, montage and continuity
- Walter Murch, Rule of Six (University of Texas course page summarising the book)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

### Giorno 4: Color: node, waveform, exposure, white balance

#### Where you are

The edit is fixed. Now you make shots filmed minutes apart look like one moment. First they are balanced; a creative look comes later in the course.

#### 1. Theory, and why

**What a node is**

> “You can think of a node as a transparent layer stacked on top of your clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> The Color page “just provides a way of looking at your timeline that is more appropriate for color correction.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A node holds a change to the picture. Because it sits on top, you can switch it off and see the original again. Today one node is enough.

**Balance before style**

> “The first phase of color grading a project is to balance or normalize every shot,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Before you can grade footage creatively, you must adjust shot luminance and chrominance.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Luminance is brightness, chrominance is color. A style applied to shots that disagree keeps them disagreeing. The Colorist Guide also notes that the order is flexible, because you often go back and adjust.

**Measure with scopes**

> The waveform “represents the entire potential luminance range of the image.” Black is at the bottom, white at the top. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> The Parade is read “from bottom to top with absolute black at line 0 and absolute white at line 1023.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Scopes show numbers as a picture. The waveform answers "how bright?". The Parade draws red, green and blue separately, so it answers "is one color stronger?". On a neutral white object the three should be close.

**Clipping**

> “Otherwise, the image will clip—cut off parts of the image data—and lose detail.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The signal has a floor and a ceiling. What is pushed beyond them becomes flat black or flat white, and the differences inside that area disappear from the exported file.

**Offset**

> “The Offset adjusts the overall picture,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Offset “affects the entire image uniformly.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Everything moves up or down together, shadows and highlights alike. That makes it a simple first tool for exposure, and it is also why you check the blacks after using it.

**Contrast and pivot**

> Pivot “establishes the contrast balance.” Moving it left raises overall brightness and reduces shadows. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Contrast spreads values apart: dark darker, bright brighter. The pivot is the value they spread away from, like the screw of a pair of scissors. Where you put it decides whether the picture as a whole gets brighter or darker.

**Temperature and tint**

> Summary: Dragging Temp to the left cools the image. Dragging Tint to the left reduces the pink tone. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Temp works on the warm to cool direction, Tint on the pink to green direction. They are two different axes, so a green cast cannot be removed with Temp alone.

**Matching shots**

> A wide shot “is likely to have the best overall representation of light sources and shadow tones.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> When matching with scopes, “the goal is not to fully match the parades to each other.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Choose one shot as the reference and bring the others to it. A close-up of a red cup will never draw the same graph as the whole kitchen: compare how the three channels relate to each other, not the shapes.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Read brightness | Waveform scope | Manufacturer |
| Read color balance | Parade scope | Manufacturer |
| Move the whole picture | Offset | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Color page. Open Scopes and choose Waveform. Select Primaries, Color Wheels.
2. Node 01: right-click, Node Label, BASE.
3. Controls: Offset ring under the fourth wheel; Contrast and Pivot above or below the wheels; Temp and Tint in the primaries strip.
4. Ctrl+D or Cmd+D switches the node off and on. To copy a grade, select the target clip and middle-click the thumbnail of the source clip.

Not verified: craft habits

- A working order that is easy to follow: exposure, then contrast, then white balance, then check again.
- Keep warm light warm if it is part of the mood.
- Judge in a room without strong colored light around the screen.
- Correct gently: the camera file is 8-bit and strong stretching can show bands in smooth areas.

#### 3. Practice

Correct every clip of the 30-second edit, using one wide shot as the reference.

Done when: no shot jumps in brightness or color and you checked the scopes for each.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why balance the shots before giving them a style?
- What does the Parade tell you that the waveform does not?
- What changes if you add contrast with a different pivot?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Colorist Guide

#### Lab for this day

### Giorno 5: Audio: meters, volume, fades, music

#### Where you are

The picture is done. Today you work on the other half of the video: the pour, the flame, the cup and the music.

#### 1. Theory, and why

**Sound changes what we see**

> Added value is “the expressive and informative value with which a sound enriches a given image”. (Michel Chion, Projections of sound on image (course supplement))

> Summary: Chion observes that this value seems to come naturally from the picture, so the sound appears unnecessary. (Michel Chion, Projections of sound on image (course supplement))

In plain words: A spoon in a cup, heard clearly, makes the picture feel richer, and the viewer believes it was all in the image. That is why careful sound is worth the time even when nobody notices it.

**Ways of listening**

> Summary: Causal listening links a sound to its source. (Middlebury College, sound studies course site)

> For reduced listening, attention goes to the sound itself: “the textures, qualities of the sound produced.” (Middlebury College, sound studies course site)

> Summary: Chion names a third mode, semantic listening. I did not read a definition of it in a source. (Michel Chion, Projections of sound on image (course supplement))

In plain words: Ask two questions of each of your sounds: does the viewer understand what makes it, and how does it feel as a sound, sharp, soft, full?

**Diegetic and non-diegetic**

> Summary: Diegetic music is heard by the characters on screen. Non-diegetic music is the kind “only the audience can hear.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Your moka bubbling belongs to the world of the video. The music you add does not: it speaks to the viewer about mood.

**Mixing and Foley**

> Mixers “balance them perfectly so the audience hears exactly what the filmmakers want them to hear.” (R. Sharman, Moving Pictures, chapter on sound)

> Foley artists “fill in the missing sounds in a given scene,” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Mixing is choosing what should be heard at each moment. If a sound was recorded badly, you can record it again separately and place it under the picture: that is the idea behind Foley.

**The meters and 0 dB**

> “The meters in the mixer use a decibel (dB) scale to measure the volume of your audio clips.” “These meters range from a maximum of 0 dB down to -50 dB.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The level of 0 dBFS is assigned to the maximum possible digital level.” (dBFS, Wikipedia)

> Summary: A signal at 50% of the maximum is -6 dBFS. (dBFS, Wikipedia)

In plain words: 0 is the top, so every other level is negative. It is a ceiling, not a middle. Six decibels down means half the amplitude.

**Target levels**

> “Normal spoken dialogue should average around -12 dB on the meter.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “try to target sound effects to fall between -10 and -30 dB.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Music tracks require a wide dynamic range but should fall between -20 and -30 dB.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The numbers form a hierarchy: what carries the information is loudest, music stays underneath. Your video has no dialogue, so the action sounds take the lead role, within the range for effects. These are the guide's targets for mixing, not a law.

**Broadcast loudness is a different thing**

> Summary: EBU R 128 recommends normalising programmes to -23 LUFS. (EBU, loudness (R 128))

In plain words: This is a European broadcasting recommendation and uses a different unit (LUFS, average perceived loudness over time). It is not the target of this exercise. You will meet it in week 7.

**Fades**

> “Most audio fades are added as a corrective process to soften the incoming or outgoing audio clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Audio fade handles appear in the upper-left and upper-right corners of the clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A clip that starts or stops abruptly can be heard as a bump. A short fade lets it enter and leave gently.

**Sound and picture can cut at different moments**

> Summary: In a J-cut the next scene's sound starts before the picture changes. In an L-cut the previous sound continues over the new picture. (Ohio State open textbook, introduction to film, sound and editing)

In plain words: Picture and sound are two layers, each with its own cut points. You practise this in week 4; for now just notice it in films.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| See levels | Meters in the Mixer, 0 to -50 dB | Manufacturer |
| Fade | Drag the handle at a top corner of the clip | Manufacturer |
| Normalize Audio Levels | Non-destructive: the file on disk is unchanged | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Edit page: open the Mixer and enlarge the audio tracks to see the waveforms.
2. Change a clip's volume with the line on the clip or in the Inspector.
3. Import your music into the MUSIC bin and drag it to track A2.

Not verified: craft habits

- Track layout: A1 camera sound, A2 music, A3 extra effects.
- Balance the action sounds first and add music afterwards.
- Fade music in over about 1 s and out over about 2 s.
- Use only music you have the right to use.

#### 3. Practice

Balance the camera sound, add one music track and fade every rough edge. Then listen once with your eyes closed.

Done when: the meters never reach 0, the pour and the cup are clear and you hear no bumps.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does Chion mean by added value? Use your coffee video as the example.
- Why is music set lower than the sounds that carry information?
- Why are audio levels written as negative numbers?

#### Sources for this day

- Michel Chion, Projections of sound on image (course supplement)
- Middlebury College, sound studies course site
- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- dBFS, Wikipedia
- EBU, loudness (R 128)
- Ohio State open textbook, introduction to film, sound and editing

#### Lab for this day

### Giorno 6: Deliver the 30-second video

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 20 min | Up to 3 pickup shots that the edit showed were missing |
| 70 min | Fixes: cut, color, sound |
| 30 min | Export coffee_v02 and watch it from start to end |

#### Where you are

Until now the video exists only as instructions inside Resolve. Delivery turns those instructions into one file that others can play.

#### 1. Theory, and why

**The Deliver page and the render queue**

> “the Deliver page is designed to give you flexible options for creating output” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The job is added to the Render Queue on the right side of the window.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: You describe the file you want, add that description to a queue and start the render. Resolve then computes every picture and writes a new file.

**Container and codecs**

> Summary: YouTube recommends an MP4 container, H.264 video and AAC-LC audio at 48 kHz (Opus and others are also accepted). (YouTube Help, recommended upload encoding settings)

> The book calls H.264 one of the “Compression formats that use interframe, temporal compression”. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The container is the box, the codec is the way the content is packed inside. Temporal compression saves space by using what neighbouring frames have in common, which is why scenes with much movement are harder to compress.

**Bitrate**

> Summary: Recommended SDR upload bitrates at 24 to 30 fps: 35 to 45 Mbps for 2160p and 8 Mbps for 1080p. (YouTube Help, recommended upload encoding settings)

In plain words: Bitrate is the amount of data for each second. These are upload recommendations, not limits. Rough size: 40 Mbps for 30 seconds is 40 x 30 / 8 = 150 MB.

**Project file, archive and media**

> “Exporting creates only a DRP (DaVinci Resolve Project) format file, which contains only the project metadata.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Archiving creates “a folder with the DRA extension that includes a DRP file for the project,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A .drp holds your decisions and no video. This is day 1 again: the project links to files. To move a whole project elsewhere you need the media too, which is what an archive is for.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add the render job | Add to Render Queue | Manufacturer |
| Start | Start Render button at the bottom of the queue (version 17 book) | Manufacturer |
| Save the project as a file | Export Project, gives a .drp without media | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Deliver page, Custom Export. File name coffee_v01, location 03_export, Single clip.
2. Format MP4, codec H.264, resolution and frame rate as the timeline. Under Quality choose Restrict to and enter the bitrate. Audio codec AAC.
3. In recent versions the start button may be labelled Render All.
4. Export Project: Project Manager, right-click the project.

Not verified: craft habits

- Watch the whole exported file outside Resolve: start, end, black frames, color jumps, clicks, volume.
- Write down three things to improve.

#### 3. Practice

Assignment. Render the video, check the file, fix what is wrong and export coffee_v02 if needed. Then send screenshots of the timeline, the Color page with scopes and the Deliver settings in chat.

Done when: the file plays from start to end, lasts 30 seconds and you have your three notes.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why is a .drp not a backup of your video?
- What is the difference between a container and a codec?
- Why might steam and flames need more bitrate than a still wall?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- YouTube Help, recommended upload encoding settings

#### Lab for this day

## Settimana 2

### Giorno 7: Review: project and media organization

Week 2 overview: genre, prerequisites, limits, drill

Genre: Macro / SFX study, 30 s (studio di dettagli e suoni)

Prerequisites (prerequisiti): W01 exported.

#### Core theory and causal logic

- Repeating the chain without help shows what you really know (course design choice, not a sourced claim).
- Sound adds value to the image (valore aggiunto). Chion · excerpt · VERIFIED
- Foley fills in sounds that are missing. Sharman, Sound · Sound · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Dark close-ups brightened in post show noise, so add light on set. UNVERIFIED · query: noise behaviour of the a6100
- Image noise reduction needs Studio [STUDIO-ONLY]. Free workaround: more light and correct exposure. BM Colorist Guide 20 · Lesson 8, pp. 362-363 · VERIFIED
- +4 and +10 close-up filters give very thin focus. ASC Shot Craft · diopters · VERIFIED

#### Error-driven diagnostic drill

Play one pour muted, then with a wrong sound, then with the right one. Name what changes.

#### Where you are

You finished your first 30 second film. This week you make a second one with less help, a study of details and sounds. Today you prepare the ground: files in order, and eight close-ups.

#### 1. Theory, and why

**A project points at your files**

> “Projects represent a single job, and they contain the timelines and clips that link to the media on your hard drives.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “DaVinci Resolve is completely non-destructive; it simply links to the unaltered files” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A project is a list of instructions: which file, from which frame to which frame, with which color and volume. The video itself stays in its folder. That gives two consequences. First, you can cut and recolor as much as you like and the camera file is never damaged. Second, if you move or rename a file after importing it, the instruction points at nothing. So you choose the final folder first and import afterwards. Day 65 shows how to point Resolve at a moved file (relink).

**The first window**

> Summary: The first window is the Project Manager: “Here, you'll find all the projects that you've created.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: One project per film. Your coffee film and this week's study stay separate, so a change in one cannot damage the other.

**What Resolve already knows about a clip**

> “Metadata can identify the format, frame rate, and resolution, among other data.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “You can specify camera metadata in the File Inspector.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Metadata (metadati) is information about the file. The technical part is read for you. What the clip shows is not: that is your job, and week 3 is built on it. Today, check one clip's information and confirm it is 25 frames per second.

**Close-up filters (diopters)**

> “Diopters are positive supplementary lenses.” (American Society of Cinematographers, Shot Craft: diopters)

> Summary: A diopter screwed on the front is described as “allowing that lens to focus on objects that are closer than its normal minimum-focusing distance”. (American Society of Cinematographers, Shot Craft: diopters)

In plain words: A lens cannot focus closer than a certain distance. A diopter is like reading glasses for it: it lets it focus closer, so a small subject fills more of the frame. The number is its power. With the lens focused at infinity, +4 puts the sharp plane at about 25 cm and +10 at about 10 cm (1 divided by the power, in metres).

**Why macro focus is so thin**

> “Also, as the lens gets significantly closer to a subject, depth of field shrinks very quickly.” (American Society of Cinematographers, Shot Craft: diopters)

> “Stopping down improves the overall performance of the lens and helps to reduce aberrations induced by the diopters.” (American Society of Cinematographers, Shot Craft: diopters)

> “Each single-lens diopter will induce some chromatic aberration into the image,” (American Society of Cinematographers, Shot Craft: diopters)

In plain words: Depth of field (profondità di campo) is the slice of space that looks sharp. Very close up it can be a few millimetres. Closing the aperture (a higher f number) makes it deeper and also reduces the diopter's faults, such as coloured fringes on bright edges (chromatic aberration). The price is less light, so you move your lamp closer.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Start a project | In the Project Manager click New Project, type a name, click Create | Manufacturer |
| Organise the Media Pool | Bins work like folders for clips. Every project starts with a Master bin | Manufacturer |
| Set the frame rate | Before importing: you cannot change it afterwards | Industry article |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. On the computer make the folder W02_macro with 01_video, 02_audio, 03_export.
2. Copy the card into 01_video and check that the copy opens before you format the card.
3. New project "W02_macro", set timeline frame rate to 25, then import.
4. Make bins: macro_video, sfx, music.

Not verified: craft habits

- For macro, keep the camera still on a tripod and move the subject or the light.
- Use manual focus with focus magnification, and check focus at full size.
- Clean the subject: at this distance dust and fingerprints are large.

#### 3. Practice

Shoot 8 close-ups of one theme (coffee beans, a pour, steam, hands, a texture). For each, start with the object moving or changing, and record 5 seconds before and after. Then import and put every clip in a bin.

Done when: no clip sits loose in the Master bin, and at least 6 of the 8 are sharp where you wanted.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why does moving a file break a project, while editing it does not damage it?
- What does a +4 diopter change?
- Why do you close the aperture for macro, and what does it cost?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- American Society of Cinematographers, Shot Craft: diopters
- Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1

#### Lab for this day

#### Flashcards

- What does a project contain? → Timelines and clips that link to the media.
- What is a diopter? → A positive supplementary lens that lets you focus closer.
- What happens to depth of field when you get very close? → It shrinks very quickly.
- Name one fault a single-lens diopter adds. → Chromatic aberration.

### Giorno 8: J-K-L and fast editing

#### Where you are

Your clips are organised. Today you learn to choose moments with one hand on the keyboard. It is the same editing as before, done faster.

#### 1. Theory, and why

**Three keys drive playback**

> “The L key plays forward, the J key plays backward, and the K key stops playback.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Summary: Holding K while pressing J plays backward at half speed. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Increases forward play speed each time you press L,” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 35, Preparing Clips for Editing and Viewer Playback (mirrored copy))

In plain words: J, K and L are next to each other under your right hand. You watch, stop and go back without touching the mouse, so your eyes stay on the picture. Slow playback helps you find the exact frame where a drop lands. Press L again, or J again, to go faster in that direction.

**Mark while you watch**

> “Press the I key to mark an In point.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “press O to mark an Out point.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The In point is the first frame you want, the Out point the last one. Press L, watch, press I when the good part starts and O when it ends. You choose by eye and rhythm rather than by dragging.

**Then send it to the timeline**

> “Append at End adds new clips after the last clip in the timeline, regardless of where the playhead is located” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Insert adds the clip to the timeline at the location of the playhead.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Overwrite covers up a clip (or part of a clip) in your timeline using the new clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Append builds a first assembly. Insert opens a space and pushes everything after it. Overwrite replaces what is there and keeps the total length, which matters when the music is already in place.

**Snapping and ripple delete**

> “As you drag, the playhead should snap to the cut point, ensuring that you are in the right spot.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “This type of deletion is often called a ripple delete because the change ripples through the rest of the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Snapping is a magnet: the playhead sticks to cut points, so you do not leave a one frame hole. Ripple delete removes a clip and pulls the following ones back, so there is no black gap.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Play, stop, reverse | L forward, K stop, J backward | Manufacturer |
| Play faster | Press L or J repeatedly | Manufacturer, v18 |
| Mark In / Out | I / O | Manufacturer |
| Insert | F9 | Manufacturer |
| Overwrite | F10 | Manufacturer |
| Ripple Delete | Shift+Backspace (Windows), Shift+Delete (Mac) | Manufacturer |
| Snapping on or off | N | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Click a clip in the Media Pool so it opens in the source viewer.
2. L to play, I at the start, O at the end, then press the Append button or drag to the timeline.
3. Repeat without touching the mouse more than needed.

Not verified: craft habits

- Keep left hand on I and O, right hand on J K L.
- Do a first pass for order only, and trim later. Two short passes beat one slow one.

#### 3. Practice

Make timeline w02_v01 from your 8 close-ups using only I, O and the add commands. Time it. Delete it, do it again, and time it again. Write both times in your notes.

Done when: your second time is shorter and you did not look at the keys for J, K, L.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What do J, K and L do?
- When would you use Overwrite instead of Insert?
- Why is snapping useful?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 35, Preparing Clips for Editing and Viewer Playback (mirrored copy)

#### Lab for this day

#### Flashcards

- Which key stops playback? → K.
- Which key plays backward? → J.
- Which keys mark In and Out? → I and O.
- What does ripple delete do to the clips after it? → Moves them back to close the gap.

### Giorno 9: Second edit from your own checklist

#### Where you are

Second edit of the week, and this time you work from your own checklist. The point is to see what you really remember. The theme is sound: close-ups feel real when you can hear them.

#### 1. Theory, and why

**Sound adds value to the picture**

> Added value is “the expressive and informative value with which a sound enriches a given image”. (Michel Chion, Projections of sound on image (course supplement))

> Summary: Chion observes that this value seems to come naturally from the picture, so the sound appears unnecessary. (Michel Chion, Projections of sound on image (course supplement))

In plain words: A silent pour is just a liquid. With a thick, slow sound it feels like syrup, with a bright splash it feels like water. The viewer believes the picture told them that. This is why sound is where a detail study succeeds or fails.

**Foley: recording the missing sounds**

> “Foley artists are a special breed of technician, part sound recordist and part performance artist.” (R. Sharman, Moving Pictures, chapter on sound)

> “Their job is to fill in the missing sounds in a given scene.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: The camera microphone rarely catches a small sound well. So you record it again, close to the source, in a quiet room: beans falling, a spoon on a cup. Then you place it under the picture at the moment of contact.

**Cut-in: going closer**

> Cut-in: “An instantaneous shift from a distant framing to a closer view of some portion fo the same space” (typo as on the page). (Yale Film Analysis guide, editing)

> Establishing shot: “A shot, usually involving a distant framing, that shows the spatial relations among the important figures”. (Yale Film Analysis guide, editing)

In plain words: A film made only of close-ups can leave the viewer lost. One wider shot says where we are, and each cut-in then reads as a detail of that place.

**Cut on the movement**

> “the trick is to end one shot in the middle of an action” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> “Our eyes are drawn to the action on screen and not the cut itself.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: Cut while the hand is still moving, and continue the movement in the next shot. The eye follows the movement and does not notice the jump.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Set the level of a fade | Drag the handle at a top corner of the clip | Manufacturer |
| Read the level | Meters in the Mixer, 0 to -50 dB | Manufacturer |
| Level guide | Sound effects between -10 and -30 dB | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Record 6 sounds with your microphone close to the source, 10 seconds of silence first.
2. Import them into the sfx bin.
3. Drag each to an audio track under its picture and slide it until the hit matches.

Not verified: craft habits

- Record each sound three times with a different strength.
- Sync by the frame of contact: the sound starts when the object touches.

#### 3. Practice

Write your own checklist of the whole chain without looking back. Then make w02_v02 following only that list, with one wide shot, your close-ups and at least 4 sounds you recorded. Afterwards compare with day 6 of week 1 and mark what you forgot.

Done when: the film has sound on every visible contact, and you have a corrected checklist.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is added value?
- Why record a sound again instead of using the camera audio?
- What does a wide shot give a film made of close-ups?

#### Sources for this day

- Michel Chion, Projections of sound on image (course supplement)
- R. Sharman, Moving Pictures, chapter on sound
- Yale Film Analysis guide, editing
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- What is Foley? → Recording sounds that are missing from a scene.
- What is added value? → What a sound adds to an image, felt as if it came from the picture.
- What is an establishing shot? → A shot that shows the spatial relations of the figures.
- Where do you place a cut to hide it? → In the middle of an action.

### Giorno 10: Review: color correction

#### Where you are

Your film is cut and has sound. Today you repeat color correction on harder material: close-ups with strong highlights and dark backgrounds.

#### 1. Theory, and why

**Balance before style**

> “The first phase of color grading a project is to balance or normalize every shot,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Before you can grade footage creatively, you must adjust shot luminance and chrominance.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Luminance is how bright, chrominance is the color. First make every shot correct and consistent. Only then give the film a mood. A style applied to unequal shots makes the differences larger.

**Read the scopes, not only your eyes**

> The waveform “represents the entire potential luminance range of the image.” Black is at the bottom, white at the top. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> The Parade is read “from bottom to top with absolute black at line 0 and absolute white at line 1023.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Your eyes adapt: after a minute a yellow picture looks normal. The scopes do not adapt. Waveform for brightness, Parade to see whether red, green and blue sit at the same height on something that should be neutral.

**Three tools and what each moves**

> “The Offset adjusts the overall picture,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Pivot “establishes the contrast balance.” Moving it left raises overall brightness and reduces shadows. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> Summary: Dragging Temp to the left cools the image. Dragging Tint to the left reduces the pink tone. (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Offset moves everything up or down together. Contrast spreads dark and light apart around a middle point, and Pivot chooses that point. Temp and Tint correct the color of the light.

**Clipping and the 8-bit limit**

> “Otherwise, the image will clip—cut off parts of the image data—and lose detail.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A highlight on a wet bean that reaches the top is flat white with nothing inside. Lowering it later gives flat grey, not detail. Your a6100 records 8 bits, 256 steps per channel, so there is less room for correction than with deeper files. Expose correctly when you shoot.

**Picture noise reduction is not in the free version**

> Summary: The noise reduction exercise needs the paid Studio edition (Lesson 8, pp. 362-363): “DaVinci Resolve Studio is required to complete the following exercise”. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: [STUDIO-ONLY] So in the free version a noisy, underexposed close-up stays noisy. The fix happens on set: more light on the subject, then correct exposure.

**Match the close-ups**

> A wide shot “is likely to have the best overall representation of light sources and shadow tones.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> When matching with scopes, “the goal is not to fully match the parades to each other.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Take the wide shot as reference and bring each close-up near it. Different subjects have different colors, so their graphs will differ. What must agree is the light: its color and the level of black.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Read brightness | Waveform scope | Manufacturer |
| Read color balance | Parade scope | Manufacturer |
| Move the whole picture | Offset | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Color page and select the wide shot first.
2. Show the scopes and switch between Waveform and Parade.
3. Correct exposure with Offset, then contrast and pivot, then Temp and Tint.
4. Copy nothing blindly: correct each close-up against the reference.

Not verified: craft habits

- Change one control at a time and switch the node off and on to compare.
- Rest your eyes for a minute before the final check.

Looked for, not verified

- How much correction an 8-bit a6100 file tolerates before banding: no manufacturer statement read.
- Color shift of your circular polarizer: no source read.

#### 3. Practice

Balance all shots of w02_v02 against the wide shot. Then deliberately push one shot too far until it breaks, and write what you see in the picture and on the scope.

Done when: no shot jumps in brightness or color when you play the film.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why balance before style?
- What does Parade show that Waveform does not?
- Why can you not recover a clipped highlight?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Colorist Guide
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20

#### Lab for this day

#### Flashcards

- What is balancing? → Making each shot correct and consistent before styling.
- What does the waveform show? → The luminance range, black at the bottom, white at the top.
- What does clipping destroy? → Detail.
- Is picture noise reduction free? → No, it needs Studio.

### Giorno 11: Backups and Export Project

#### Where you are

You have a finished film and hours of work behind it. Today you make sure a broken disk or a wrong click cannot erase it.

#### 1. Theory, and why

**Where your projects really are**

> “DaVinci Resolve uses an industry-standard database to store all your projects, bins, clips, and timelines” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Unlike most applications you may be familiar with, your projects are not saved to a location of your choosing.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “A Project Library (formerly project database), is a database file storing one or more DaVinci Resolve projects.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: There is no film.drp in your folder while you work. Projects sit inside a library that Resolve manages. So copying your video folder does not copy your edit.

**The library holds the work, not the video**

> “each project contains all the timelines, grades, clip metadata, visual effects, audio mixing, etc. for your film.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

> “A project library does not store the original media itself, only the instructions on how to use that media” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: You have two separate things to protect: the files from the camera, and the instructions. Losing either one loses the film.

**Export Project: a .drp file**

> “Exporting creates only a DRP (DaVinci Resolve Project) format file, which contains only the project metadata.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A .drp is small. It is your edit without the video. Good for a daily safety copy, or to send the work to a computer that already has the files.

**Archive: everything together**

> “Archiving a project collects all your files (even if they are on different drives)” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “To archive a project, you must do so using the Project Manager window.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “When you copy the archived folder to another computer, you must restore it in DaVinci Resolve to begin working with it.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: An archive (.dra folder) carries the project and its media. It is large, and it is what you use to move a finished film or to store it for good. You open it with Restore, not by double clicking files inside.

**Backing up the whole library**

> “Conveniently, you can back up your database within the Databases sidebar.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “After saving a backup, a .diskdb file is created.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The first rule of databases is to not rename or modify any of the folders or files in a database” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: One .diskdb file saves all the projects in a library at once, still without the video. And never tidy the library folders by hand: Resolve expects them exactly as it made them.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Save one project as a file | Export Project: .drp, no media | Manufacturer |
| Project with its media | Archive from the Project Manager: .dra folder | Manufacturer |
| Open an archive | Restore it inside Resolve | Manufacturer |
| Save a whole library | Select the library, open its details, Back Up | Manufacturer |
| Bring a library back | Restore button at the top of the Project Libraries sidebar | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Go to the Project Manager.
2. Right-click W02_macro and choose Export Project, save it into 03_export.
3. Right-click again, choose Archive, and pick a different disk if you have one.
4. Open the libraries sidebar and back up the library.

Not verified: craft habits

- Keep two copies of camera files on two different devices.
- Export the .drp with the date in its name at the end of each session.
- Test one restore once. A backup you never opened is a hope.

#### 3. Practice

Export W02_macro.drp, make one archive, and compare the two sizes. Write them in your notes and say why they differ.

Done when: you can explain what each of .drp, .dra and .diskdb would save if your computer died tonight.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why does copying the video folder not back up your edit?
- What is the difference between .drp and .dra?
- Why must you not rename folders inside a library?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy)

#### Lab for this day

#### Flashcards

- What does a .drp contain? → Project metadata only, no media.
- Where can you archive a project? → In the Project Manager.
- What file does a library backup create? → A .diskdb file.
- Does a library store the media? → No, only the instructions for using it.

### Giorno 12: 30-second video on your own, plus .drp file

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 40 min | Macro and SFX shoot (CPL, +4, PavoTube) |
| 80 min | Edit, export, save the .drp |

#### Where you are

Day 6: you work alone. A 30 second macro film, shot today or completed with today's pickups, exported, plus the .drp. No step by step help. Send both when you are done and I will grade them.

#### 1. Theory, and why

**What is being tested**

> “The real artistry of editing is achieved in the pacing of the clips you assembled in the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The chain is now known. What shows is your choices: which details, in which order, how long each stays, and what you hear.

**Every room has a sound**

> “Every space, interior or exterior, has its own unique, underlying ambient sound.” (R. Sharman, Moving Pictures, chapter on sound)

> “Room tone recordings can be used to fill in those gaps and match the sound floor of the recorded dialogue.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Record 30 seconds of the empty room. Put it under the whole film. Without it, the sound drops to dead nothing between effects and the viewer notices every cut.

**Silence is a choice**

> “Silence can punctuate an emotional moment or put us in the headspace of a character”. (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Removing music just before the main moment draws attention to it. Silence you chose is different from silence you forgot.

**Deliver it**

> “the Deliver page is designed to give you flexible options for creating output” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Summary: YouTube recommends an MP4 container, H.264 video and AAC-LC audio at 48 kHz (Opus and others are also accepted). (YouTube Help, recommended upload encoding settings)

In plain words: MP4 with H.264 and AAC plays almost everywhere, including your phone. Export, then watch the exported file itself from start to end, because that is what I will see.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add the render job | Add to Render Queue | Manufacturer |
| Start | Start Render button at the bottom of the queue | Manufacturer |
| Save the project as a file | Export Project, gives a .drp without media | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Deliver page: choose a preset, set format MP4 and codec H.264.
2. Name the file w02_macro_v01, choose 03_export.
3. Add to Render Queue, then start the render.
4. Export the .drp into the same folder.

Not verified: craft habits

- Finish picture first, then sound, then export once.
- Write a short rationale: theme, order of shots, and one choice you would change.

#### 3. Practice

Make the 30 second film from your own checklist. Send me the video, the .drp, and three lines of rationale.

Done when: the exported file is 30 seconds, plays on your phone, has sound on every contact and no sudden silence, and the .drp is saved.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why did you order the shots this way?
- Which sound adds the most value and why?
- What is the weakest shot, and what would you do with more time?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- R. Sharman, Moving Pictures, chapter on sound
- YouTube Help, recommended upload encoding settings

#### Lab for this day

#### Flashcards

- Why record room tone? → To fill gaps and match the sound floor.
- Which container and codec for upload? → MP4 with H.264.
- Does the .drp carry the video? → No.

## Settimana 3

### Giorno 13: Project Manager and Project Libraries

Week 3 overview: genre, prerequisites, limits, drill

Genre: Product spot, 20 s (spot di prodotto)

Prerequisites (prerequisiti): W01 and W02 finished and backed up.

#### Core theory and causal logic

- Cataloging (catalogazione) lets you find a shot by what it is. BM Beginner's Guide 17 · Lesson 3 · VERIFIED BM Reference Manual 18, ch. 16 · Project Libraries · VERIFIED Frame.io 2023 · Power Bins · VERIFIED
- A .dra archive includes the media, a .drp does not. BM Beginner's Guide 17 · § n/r · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Mixed light on a product is hard to separate later, so use one color of light. UNVERIFIED · query: source on mixed lighting
- Variable ND and polarizer can shift color. UNVERIFIED · query: source on VND and CPL color shift

#### Error-driven diagnostic drill

Time yourself finding 5 specific clips, add metadata, then time it again.

#### Where you are

You have two films and their projects. From this week you stop working film by film and build a system. Today: where projects live and how to keep them in order.

#### 1. Theory, and why

**The Project Library**

> “A Project Library (formerly project database), is a database file storing one or more DaVinci Resolve projects.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

> “each project contains all the timelines, grades, clip metadata, visual effects, audio mixing, etc. for your film.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: Think of three levels. The library is the cabinet, each project is a folder inside it, and timelines and bins are the papers inside the folder. Older books call the library a "database": it is the same thing.

**Video stays outside**

> “A project library does not store the original media itself, only the instructions on how to use that media” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: The library stays small even with hours of footage, because it holds only decisions. So your camera folders are a separate thing to organise and copy.

**More than one library**

> “Creating a new database can be useful for organization” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “You can import existing project libraries to pass multiple projects between systems.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: You could keep one library for course exercises and one for real work. Exercises then never appear next to a client project, and you can back up each one on its own schedule.

**Handle it only from inside Resolve**

> “The first rule of databases is to not rename or modify any of the folders or files in a database” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “You can also back up project libraries by exporting them, and then reimport them later.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: The files of a library are not meant for you to move, rename or clean. Use the library sidebar for every operation.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| New local library | Project Libraries sidebar, Local, Add Project Library, Create, name and location, Create | Manufacturer |
| Back up a library | Select it, open its details, Back Up | Manufacturer |
| Restore a library | Restore button at the top of the sidebar | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Project Manager and show the Project Libraries sidebar.
2. Create a local library "course" in a folder of your choice.
3. Create a project inside it and check you can switch between libraries.
4. Move nothing by hand: to copy old projects across, export each as .drp and import it.

Not verified: craft habits

- One library per kind of work.
- Name projects with week and subject, for example W03_spot.

Looked for, not verified

- Cloud and network libraries: not part of this free, single user course, so not studied.

#### 3. Practice

Create the library course. Bring your W01 and W02 projects into it. Then back the library up and write where the .diskdb file is.

Done when: your three projects are in one library and you have one backup of it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between a library and a project?
- Why is a library small?
- Why would you keep two libraries?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- What was a Project Library called before? → Project database.
- Does it store your video? → No.
- Should you rename folders inside it? → No.

### Giorno 14: Project presets

#### Where you are

Every new project so far needed the same settings typed again. Today you save them once.

#### 1. Theory, and why

**A preset is a saved set of settings**

> “To create a project preset, go to File->Project Settings (Shift+9).” (Frame.io blog (2024), Turn a project settings preset into the default settings)

> Summary: After adjusting the settings, open the menu with three dots, choose Save Current Settings as Preset, give it a name and press OK. (Frame.io blog (2024), Turn a project settings preset into the default settings)

In plain words: Frame rate, resolution and the other project settings can be stored under a name. Next time you choose the name instead of setting each value. Fewer choices made from memory means fewer mistakes.

**Why it matters most for frame rate**

> “You can't change this project setting after importing your media.” (Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1)

In plain words: A wrong frame rate discovered after editing cannot be fixed in that project. A preset that already says 25 removes the chance of forgetting.

**A default for new projects**

> Summary: The article shows how to “apply this preset to any new project from now on.” (Frame.io blog (2024), Turn a project settings preset into the default settings)

In plain words: You can go one step further and make your preset the starting point of each new project.

**Render presets are a different thing**

> Summary: When you choose a preset, “DaVinci Resolve configures the Render Settings” to suit the destination. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “At the top of the Render Settings, choose Options > Save As New Preset.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A project preset describes how you work on the timeline. A render preset describes the file you export. You need one of each.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Open Project Settings | File, Project Settings, or Shift+9 | Industry article |
| Save a project preset | Three dots menu, Save Current Settings as Preset | Industry article |
| Save a render preset | Deliver page, top of Render Settings, Options, Save As New Preset | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. New empty project, open Project Settings.
2. Timeline resolution 3840 x 2160 or 1920 x 1080, timeline frame rate 25.
3. Save the preset as "a6100_25p".
4. On the Deliver page set MP4 and H.264, then save the render preset "web_1080".

Not verified: craft habits

- Put the camera and the frame rate in the preset name.
- Write in your notes what each value is and why, so the preset is not a black box.

Looked for, not verified

- The rest of the settings page (color management) comes in week 15.

#### 3. Practice

Save the two presets. Then make a new project, apply a6100_25p and check every value one by one.

Done when: a new project is ready to import in under one minute.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between a project preset and a render preset?
- Why must the frame rate be right before importing?
- Which of your values would you change for a 50 fps timeline, and why not?

#### Sources for this day

- Frame.io blog (2024), Turn a project settings preset into the default settings
- Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Shortcut for Project Settings? → Shift+9.
- Which preset describes the exported file? → The render preset.
- Why put 25 fps in a preset? → The rate cannot be changed after import.

### Giorno 15: Metadata and keywords

#### Where you are

You have clips from two weeks with names like C0001. Today you describe them, so that you can find a shot by what it shows.

#### 1. Theory, and why

**Metadata: information about a clip**

> “Metadata can identify the format, frame rate, and resolution, among other data.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “You can specify camera metadata in the File Inspector.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Some is written by the camera. The rest you add: what is in the shot, which scene, whether the take is good.

**Keywords**

> “Smart bins are automatically created for any keyword you tag to a clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Summary: Keywords are typed in the Metadata Editor. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A keyword (parola chiave) is a label. One clip can carry several: hand, pour, macro. A folder cannot do that, because a clip lives in one bin only. With keywords the same clip is found from three directions.

**Many clips at once**

> “Metadata can be added to single or multiple clips simultaneously.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Select all the coffee clips and give them "coffee" in one action. Then refine one by one with what differs.

**A small, fixed vocabulary**

> Establishing shot: “A shot, usually involving a distant framing, that shows the spatial relations among the important figures”. (Yale Film Analysis guide, editing)

> Cut-in: “An instantaneous shift from a distant framing to a closer view of some portion fo the same space” (typo as on the page). (Yale Film Analysis guide, editing)

In plain words: Film study gives names to kinds of shots. Using fixed words matters more than which words: if you write "close", "closeup" and "CU" for the same thing, a search finds only a third of your shots.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add information to a clip | Metadata Editor, keywords field | Manufacturer |
| Camera information | File Inspector | Manufacturer |
| Edit several clips | Select them together, then type once | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Select a clip in the Media Pool and open the Metadata panel.
2. Find the keywords field, type a word, press Enter.
3. Select several clips with Shift or Ctrl/Cmd and add the shared word.

Not verified: craft habits

- Write your word list on paper first: subject, action, shot size, quality.
- Use singular, lower case, one language.
- Tag right after importing, while you remember the shoot.

#### 3. Practice

Write a list of at most 20 keywords. Tag every clip of W01 and W02 with at least three: subject, action, shot size.

Done when: you can say which keyword finds any given shot.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What can keywords do that bins cannot?
- Why use a fixed vocabulary?
- Name three keywords for your pour shot.

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Yale Film Analysis guide, editing

#### Lab for this day

#### Flashcards

- What is metadata? → Information about a clip.
- Can one clip have several keywords? → Yes.
- Can you edit many clips together? → Yes.

### Giorno 16: Smart Bins and Power Bins

#### Where you are

Your clips are labelled. Today those labels start working: bins that fill themselves, and a shelf shared by all projects.

#### 1. Theory, and why

**Smart Bins search for you**

> “Smart bins search your entire project to group clips based on metadata that you define.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “a smart bin's contents will continually update as new footage is added to your project.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A normal bin is a box: you put clips in it. A Smart Bin is a question, for example "which clips have the keyword macro?". The answer changes by itself when you import and tag more. The clips do not move.

**Keywords make them automatically**

> “Smart bins are automatically created for any keyword you tag to a clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The work of day 15 already built bins. You write your own rules when you need a combination, for example macro and 50 fps.

**Power Bins cross projects**

> “In short, a Power Bin is simply a location to keep assets that you want to make available across multiple Resolve projects.” (Frame.io blog (2023), Find and enable Resolve Power Bins)

> Summary: In Resolve 18 and later they are shown from the menu with three dots at the top of the Media Pool; in 17 and earlier from View, Show Power Bins. (Frame.io blog (2023), Find and enable Resolve Power Bins)

In plain words: Music you reuse, your room tones, a title: put them in a Power Bin once and they are there in every project of that library. The files themselves stay on disk, so keep them in a folder that never moves.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Group clips by a rule | Smart Bin based on metadata | Manufacturer |
| Show Power Bins (18 and later) | Three dots menu at the top of the Media Pool | Industry article |
| Show Power Bins (17 and earlier) | View, Show Power Bins | Industry article |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Look under the bins for the Smart Bins area and open one of the keyword bins.
2. Right-click that area to add a Smart Bin, then set the rule: keyword contains macro.
3. Add a second condition on frame rate.
4. Show Power Bins and add a bin "sfx_library".

Not verified: craft habits

- Make few Smart Bins that answer questions you really ask.
- Keep a folder on disk called library_assets for everything in Power Bins.

Looked for, not verified

- Whether your version shows every option of the book: check on screen.

#### 3. Practice

Make two Smart Bins of your own and one Power Bin with your room tone and two sounds. Open another project and check the Power Bin is there.

Done when: a newly imported and tagged clip appears in the right Smart Bin without dragging it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between a bin and a Smart Bin?
- What is a Power Bin for?
- What happens if you move the file of a Power Bin asset on disk?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Frame.io blog (2023), Find and enable Resolve Power Bins

#### Lab for this day

#### Flashcards

- What fills a Smart Bin? → A rule about metadata.
- Does it update with new footage? → Yes.
- What is a Power Bin? → A place for assets shared across projects.

### Giorno 17: Cataloging 30 clips

#### Where you are

Today is practice with a number: 30 clips catalogued. Some are old, some are new tests of your product.

#### 1. Theory, and why

**The aim is to find, not to decorate**

> “Smart bins search your entire project to group clips based on metadata that you define.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Every field you fill must answer a question you will ask later: what is it, how close, is it usable. A field nobody searches is lost time.

**Markers inside a clip**

> “You can use markers to annotate clips in the source, identify a specific time in the timeline, or label a range of time.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Keywords describe the whole clip. A marker (segnalibro) describes a moment: "drop lands here", "hand enters". In a long take this saves watching it again.

**Batch first, detail after**

> “Metadata can be added to single or multiple clips simultaneously.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: First pass: everything that whole groups share. Second pass: one clip at a time, only what differs.

**Product tests**

> Custom white balance “Memorizes the basic white color under the light conditions for the shooting environment.” (Sony α6100 (ILCE-6100) Help Guide)

> “as the lens gets significantly closer to a subject, depth of field shrinks very quickly.” (American Society of Cinematographers, Shot Craft: diopters)

In plain words: A product must keep its color from shot to shot, so set a custom white balance under your lamp and leave it. If you shoot it very close, check the focus on the label or logo.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Mark a moment | Markers on a clip or on the timeline | Manufacturer |
| Tag groups | Select several clips and add metadata once | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Play a clip in the source viewer and press M where something happens.
2. Double click the marker to give it a name.
3. Use the search field or a Smart Bin to test what you find.

Not verified: craft habits

- Mark good takes with one fixed word, for example "keep".
- Tag bad takes too, so you do not judge them twice.

#### 3. Practice

Catalogue 30 clips. Then time yourself finding these five: a pour, a wide shot, a shot with a hand, a 50 fps shot, your best take. Write the time.

Done when: 30 clips carry keywords and each of the five is found in under 20 seconds.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- When do you use a marker instead of a keyword?
- Why tag groups first?
- Which field did you never search?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Sony α6100 (ILCE-6100) Help Guide
- American Society of Cinematographers, Shot Craft: diopters

#### Lab for this day

#### Flashcards

- What does a marker describe? → A moment or a range of time.
- What does a keyword describe? → The clip.
- Why test with a timer? → To see whether the catalogue saves time.

### Giorno 18: A reusable template project

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 45 min | Product shoot (polyboards, PavoTube, CPL, RS3 Mini) |
| 75 min | Edit inside your new template, then save the template |

#### Where you are

Day 6: you shoot a 20 second product spot and edit it inside a template you will reuse for the rest of the course.

#### 1. Theory, and why

**A template is an empty project, ready**

> “Exporting creates only a DRP (DaVinci Resolve Project) format file, which contains only the project metadata.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “each project contains all the timelines, grades, clip metadata, visual effects, audio mixing, etc. for your film.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy))

In plain words: If a project holds bins, settings and an empty timeline and no video, its .drp is a light template. Import it, rename it, and start. Keep one clean copy that you never edit.

**A spot is very short**

> “there's a scientific term for how long it takes us to register visual information: the content curve.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> “ellipsis, an edit that slices out time or events we don't need to see to follow the story.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: 20 seconds hold few shots, and each must be read at once. Choose simple, clear pictures and skip every step the viewer can guess.

**Where, then what**

> Establishing shot: “A shot, usually involving a distant framing, that shows the spatial relations among the important figures”. (Yale Film Analysis guide, editing)

In plain words: One view of the product in its place, then details, then the product again, clear, at the end. This order is my suggestion, not a rule from a source.

**Keep the whole job**

> “Archiving a project collects all your files (even if they are on different drives)” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Export the .drp of the finished spot. Archive it if it matters to you, with its media.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Save the template | Export Project, .drp | Manufacturer |
| Export the spot | Your render preset, then Add to Render Queue | Manufacturer |
| Archive | Project Manager, Archive | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. New project from the a6100_25p preset.
2. Make bins: video, audio, graphics, timelines; one empty timeline.
3. Export it as TEMPLATE_a6100.drp before importing any clip.
4. Import the product shots, edit, export.

Not verified: craft habits

- One light direction and one color of light on a product.
- Look at reflections: glossy products show your lamp and yourself.
- Hold the last shot long enough to read the product.

Looked for, not verified

- Product lighting setups and mixed light: no source read.
- Color shift of variable ND and polarizer filters: no source read.

#### 3. Practice

Save the template. Then shoot and edit the 20 second spot inside a copy of it. Send me the video, the two .drp files and three lines of rationale.

Done when: the spot is 20 seconds, its color matches between shots, and the empty template opens on its own.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is in your template and why?
- Which shot did you remove, and was anything lost?
- Where does the viewer learn what the product is?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy)
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Yale Film Analysis guide, editing

#### Lab for this day

#### Flashcards

- Why is a .drp a good template? → It is light: settings and structure, no media.
- Edit in the template or in a copy? → A copy.
- What limits a 20 second spot? → Few shots, each read at once.

## Settimana 4

### Giorno 19: J-cuts and L-cuts

Week 4 overview: genre, prerequisites, limits, drill

Genre: Two-person dialogue + look, 1 min (dialogo a due e look)

Prerequisites (prerequisiti): Cuts on action (W01), template (W03), a second person. Your low-cost microphone is fine for study.

#### Core theory and causal logic

- J-cut and L-cut separate the sound cut from the picture cut. Ohio State textbook · sound and editing · VERIFIED
- Ripple changes the total duration, Roll moves the cut point. BM Beginner's Guide 17 · § n/r · VERIFIED
- Slip keeps position and duration. BM Beginner's Guide 17 · § n/r · VERIFIED
- Slide keeps the clip content and length and moves it. BM Reference Manual 12, ch. 17 · Slide · VERIFIED
- Stay on one side of the action. Purdue notes · § n/r · VERIFIED
- Murch ranks emotion first. Murch (summary) · Rule of Six, secondary summary · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Two faces share one white balance, so light both in the same way. UNVERIFIED · query: source on white balance with two subjects
- Room noise is hard to remove later. UNVERIFIED · query: free audio noise reduction options

#### Error-driven diagnostic drill

Shoot one reverse shot from the wrong side, then explain why the eyelines break.

#### Where you are

You can cut picture and sound together. In a conversation that sounds stiff. Today you learn to cut them at different moments.

#### 1. Theory, and why

**Two kinds of split edit**

> Summary: In a J-cut the next scene's sound starts before the picture changes. In an L-cut the previous sound continues over the new picture. (Ohio State open textbook, introduction to film, sound and editing)

> Summary: The book says J and L cuts are “most commonly used in dialogue scenes”. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The names come from the shape of the clips on the timeline: the audio sticks out to the left like the foot of a J, or to the right like the foot of an L.

**Why it feels natural**

> Summary: Sharman writes that sound does not only accompany the picture: “it shapes how we see what's on screen.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: In a real conversation you hear the other person begin before you turn your head (J), and you keep hearing the speaker while you watch the listener react (L). Cuts that follow this feel like attention, not like a slideshow.

**Picture and sound are linked until you say so**

> “Even though you selected only the video track, both the video and audio tracks are selected.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Click the Link Audio/Video button (or press Shift-Command-L).” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

In plain words: By default a click takes picture and sound together, which protects sync. For a J or L cut you release the link for a moment, move only one edge, then link again. The manual names Mac keys: on Windows Command is Ctrl (my note).

**The listener carries meaning**

> Summary: The Kuleshov effect: the same shot of an actor is read as a different emotion depending on the shots placed around it. (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: With an L-cut you choose what the viewer sees while hearing a sentence. The face of the person listening often says more than the mouth speaking.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Selection of picture and sound | Linked selection takes both | Manufacturer |
| Turn Linked Selection off or on | Link Audio/Video button, or Shift Command L (Ctrl Shift L) | Manufacturer, v18 |
| Trim mode | T: trims ripple instead of leaving gaps | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Turn Linked Selection off (chain icon above the timeline), or Alt/Option click only the audio edge.
2. Roll only the audio edit earlier for a J-cut, later for an L-cut.
3. Turn Linked Selection back on.

Not verified: craft habits

- Make all the straight cuts first, then split the ones that feel abrupt.
- Start with half a second and judge by ear.

#### 3. Practice

Record yourself saying two short lines as two clips. Make one version with straight cuts, one with a J-cut, one with an L-cut. Play them without looking at the timeline and describe the difference.

Done when: you can hear which version is which without seeing the timeline.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What starts early in a J-cut?
- What continues in an L-cut?
- Why show the listener?

#### Sources for this day

- Ohio State open textbook, introduction to film, sound and editing
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy)
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing

#### Lab for this day

#### Flashcards

- J-cut? → The next sound starts before its picture.
- L-cut? → The previous sound continues over the new picture.
- Where are they most used? → Dialogue scenes.

### Giorno 20: Ripple and Roll

#### Where you are

The dialogue lives in the exact frame where you change shot. Today you move those frames with two tools that behave differently.

#### 1. Theory, and why

**Trim Edit mode**

> Summary: In Trim edit mode, trims ripple the timeline instead of leaving gaps. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Click the Trim Edit button, or press the T key.” (Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version))

In plain words: In normal selection mode, shortening a clip can leave a hole. In trim mode the rest of the timeline follows.

**Ripple: one side, the length changes**

> Ripple “Shortens or lengthens the end of an outgoing clip or the beginning of an incoming clip”. (Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version))

In plain words: Use it when a shot itself is too long or too short: a pause before an answer, a tail after a line. Everything after it moves, so your total time changes.

**Roll: the cut point moves, the length stays**

> “roll trims simultaneously trim both the end of the outgoing clip and the start of the incoming clip.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Use it when both shots are good and only the moment of the change is wrong. What one clip gains the other loses. With music already placed, nothing after the cut slips out of time.

**How to choose**

> Summary: Criteria and weights: emotion 51%, story 23%, rhythm 10%, eye-trace 7%, two-dimensional plane of the screen 5%, three-dimensional space 4%. (Walter Murch, Rule of Six (University of Texas course page summarising the book))

In plain words: Ask first whether the pause carries a feeling. A silence before "yes" may be the most important part of the scene: do not ripple it away just to be quicker.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Enter Trim mode | T | Manufacturer, v12 |
| Ripple with the mouse | Drag one side of an edit point | Manufacturer, v12 |
| Roll with the mouse | Drag the edit point between two clips | Manufacturer, v12 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Press T.
2. Place the mouse near the cut: one side gives the ripple shape, the middle gives the roll shape.
3. Drag, play, undo if it is worse.

Not verified: craft habits

- Play two seconds before and after each trim.
- Trim the sound of a line by ear, then check the picture.

#### 3. Practice

Take your two-line test. Ripple until the pause feels too short, then too long, then right. Then roll the same cut 6 frames each way. Note what changed in the total duration each time.

Done when: you can predict, before dragging, whether the total duration will change.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which trim changes the total?
- When would you roll?
- Which criterion does Murch rank first?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version)
- Walter Murch, Rule of Six (University of Texas course page summarising the book)

#### Lab for this day

#### Flashcards

- Key for Trim mode? → T.
- Ripple changes… → the total duration.
- Roll changes… → the position of the cut only.

### Giorno 21: Slip and Slide

#### Where you are

Two more trims. Both leave the total duration alone, and both save you from deleting a clip and placing it again.

#### 1. Theory, and why

**Slip: same place, different content**

> “Keeps a clip in the same place in the Timeline, while changing the range of media that appears in that spot.” (Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version))

> Summary: The book describes “Slipping a clip so that you shift the range without changing the clip's duration or position in the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The clip is a window on a longer recording. Slip moves the recording behind the window. Use it when the timing is right but you want the moment where the eyes move, or a cleaner start of a gesture.

**Slide: same content, different place**

> Slide “Keeps a clip's range of media the same, but moves that clip to the left or right”. (Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version))

> Summary: It does so by shortening the clip on one side while lengthening the clip on the other side. (Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version))

In plain words: The clip moves between its two neighbours, which give and take the space. Use it to put a reaction a little earlier or later while keeping the reaction itself intact.

**Both need spare material**

> “When creating a transition, frames from the two clips will overlap.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: As with transitions, you can only reveal frames that were recorded. These spare frames are called handles (maniglie). This is why you record a few seconds before and after each line.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Slip with the mouse | In Trim mode, drag the upper middle of the clip | Manufacturer, v12 |
| Slide with the mouse | In Trim mode, drag the name bar at the bottom of the clip | Manufacturer, v12 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Press T.
2. Upper part of the clip: drag to slip. Watch the small frames that show the new start and end.
3. Lower name bar: drag to slide.
4. The book used here is for version 12: if your pointer differs, send me a screenshot.

Not verified: craft habits

- Leave 3 seconds of silence before and after every line when shooting.
- Try slip before reshooting.

#### 3. Practice

Put three clips in a row. Slip the middle one until a gesture begins exactly at the cut. Then slide it 10 frames each way and watch what the neighbours do.

Done when: you can explain what moves and what stays for both.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which trim changes what you see inside the same space?
- What do the neighbours do during a slide?
- Why record extra seconds?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Slip changes… → which part of the recording you see.
- Slide changes… → where the clip sits.
- Do they change the total? → No.

### Giorno 22: Cutting on action

#### Where you are

You know the tools. Today is about the decision: which frame, and between which two views.

#### 1. Theory, and why

**Cut inside the movement**

> “the trick is to end one shot in the middle of an action” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> “Our eyes are drawn to the action on screen and not the cut itself.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: A person lifts a cup. Cut while the cup is rising and continue the rise in the next shot. Cut when everything is still and the eye has nothing to follow, so it notices the change.

**Change the angle enough**

> Summary: If the camera moves less than 30 degrees between two shots, the edit jumps abruptly. Move it more than 30 degrees, staying on one side of the action. (Purdue University course notes, montage and continuity)

> “Jump cuts are used expressively, to suggest the ruminations or ambivalences of a character.” (Yale Film Analysis guide, editing)

In plain words: Two nearly equal views look like a skipped frame. That is a fault when you wanted it smooth, and a tool when you want to show nervousness. The difference is whether you chose it.

**The aim of continuity**

> Continuity editing: “A system of cutting to maintain continuous and clear narrative action.” (Yale Film Analysis guide, editing)

In plain words: The action must remain one action across the two shots: same hand, same position, same direction.

**When rules collide**

> Summary: If something must be sacrificed, give up from the bottom of the list first: space before plane, plane before eye-trace, eye-trace before rhythm, rhythm before story, story before emotion. (Walter Murch, Rule of Six (University of Texas course page summarising the book))

In plain words: A take with the right feeling and a small continuity slip often wins over a perfect one that is dead.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Cut a clip at the playhead | Blade mode splits clips into sections | Manufacturer |
| Fine adjust | Trim mode, T | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Shoot one action from two angles more than 30 degrees apart, performing it fully both times.
2. In the first shot set the Out point in mid movement.
3. In the second find the same position and set the In point there.
4. Move the cut one or two frames and compare.

Not verified: craft habits

- Repeat the whole action in every take.
- Often the new shot reads better if the action overlaps by a couple of frames: try and judge.

#### 3. Practice

Make three cuts of the same action: before it, in the middle, after it. Show them to someone and ask which they noticed least.

Done when: you have one cut on action that nobody notices.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why does movement hide a cut?
- What does the 30 degree rule prevent?
- Give a case where you would keep a continuity mistake.

#### Sources for this day

- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Purdue University course notes, montage and continuity
- Yale Film Analysis guide, editing
- Walter Murch, Rule of Six (University of Texas course page summarising the book)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Where do you cut to hide it? → In the middle of an action.
- Minimum change of angle? → 30 degrees.
- First criterion for Murch? → Emotion.

### Giorno 23: A two-person dialogue

#### Where you are

Today you shoot. Two people, one short conversation, 30 minutes of camera time, then a rough cut.

#### 1. Theory, and why

**Show the space, then the faces**

> Establishing shot: “A shot, usually involving a distant framing, that shows the spatial relations among the important figures”. (Yale Film Analysis guide, editing)

> Shot/reverse shot: “Two or more shots edited together that alternate characters, typically in a conversation situation.” (Yale Film Analysis guide, editing)

In plain words: First one wide view: who is where. Then one shot of each person, usually over the other's shoulder or close beside it.

**The 180 degree rule**

> “The "180° rule," shown in the diagram below, dictates that the camera should stay in one of the areas” of the axis of action. (Yale Film Analysis guide, editing)

> Eyeline match: “A cut obeying the axis of action principle, in which the first shot shows a person off in one direction” and the second shows what that person sees. (Yale Film Analysis guide, editing)

In plain words: Draw an imaginary line through the two people. Keep the camera on one side of it. Then A always looks to the right and B always to the left, and the viewer believes they look at each other. Cross the line and both can seem to look the same way.

**Record the voice first**

> “The main job of location sound recordists is to isolate dialogue and shut out every other sound.” (R. Sharman, Moving Pictures, chapter on sound)

> “Every space, interior or exterior, has its own unique, underlying ambient sound.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Put your microphone as close to the mouth as it can go without entering the frame. Switch off fridge, fan and phone. A cheap microphone close to the speaker beats a good one far away. Then record 30 seconds of silence in the room. If you record on a separate device, clap once at the start of each take: day 27 shows how to line that sound up with the picture.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Mark In / Out | I / O | Manufacturer |
| Append in order | Append at End adds after the last clip | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Write 6 to 8 lines of dialogue.
2. Place the camera: wide, then A, then B, all on the same side of the line.
3. Play the whole scene in each setup.
4. Record the room tone, then import, tag and cut in order.

Not verified: craft habits

- Same lens height and distance for the two single shots.
- Say the take number aloud before each take.
- Keep the light and the white balance unchanged between setups.

#### 3. Practice

Shoot wide, A and B. As a drill, shoot one extra B from the wrong side and try it in the cut. Then make the rough cut with straight cuts only.

Done when: the rough cut plays from start to end and you can explain why the wrong side shot fails.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the line of action?
- What does the establishing shot tell the viewer?
- Why record the room without voices?

#### Sources for this day

- Yale Film Analysis guide, editing
- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Which shots alternate characters? → Shot/reverse shot.
- Where does the camera stay? → On one side of the line.
- First job of location sound? → Isolate dialogue.

### Giorno 24: A one-minute scene

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 25 min | Up to 3 reshoots |
| 95 min | Final cut, look, export |

#### Where you are

Day 6 and the end of month 1. One minute, two people, a finished scene: trims, split edits, sound and a simple look.

#### 1. Theory, and why

**Finish the cut before the look**

> “The real artistry of editing is achieved in the pacing of the clips you assembled in the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Color every shot only when the cut is settled. Otherwise you grade clips that will not be in the film.

**Balance, match, then style**

> “The first phase of color grading a project is to balance or normalize every shot,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> A wide shot “is likely to have the best overall representation of light sources and shadow tones.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

In plain words: Balance the wide shot, match the two faces to it, and only then add your look: for example slightly warmer, or slightly lower contrast. The look must be the same on every shot, or the two people seem to be in different rooms.

**One sound world**

> “Room tone recordings can be used to fill in those gaps and match the sound floor of the recorded dialogue.” (R. Sharman, Moving Pictures, chapter on sound)

> “Normal spoken dialogue should average around -12 dB on the meter.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Music tracks require a wide dynamic range but should fall between -20 and -30 dB.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Lay room tone under the whole scene. Bring both voices to a similar level. Music stays well below the voices.

**Export and keep**

> “the Deliver page is designed to give you flexible options for creating output” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Archiving a project collects all your files (even if they are on different drives)” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Export with your render preset, watch the file, and archive the project: it is your first real scene.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Read the level | Meters in the Mixer | Manufacturer |
| Even out volume | Normalize Audio Levels, non-destructive | Manufacturer |
| Fade | Drag the handle at a top corner of the clip | Manufacturer |
| Archive | Project Manager, Archive | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Lock the cut: trims, J and L cuts.
2. Set voice levels, add room tone, then music.
3. Color page: balance, match, then the look.
4. Export, watch, archive.

Not verified: craft habits

- Listen once with eyes closed, watch once with sound off.
- Check the faces first: the viewer looks there.

Looked for, not verified

- White balance with two subjects under different light: no source read.

#### 3. Practice

Deliver the one minute scene with at least one J-cut, one L-cut, one cut on action, room tone and a consistent look. Send me the video, the .drp and a rationale of five lines. This is the month 1 exam piece.

Done when: the scene is about one minute, voices are clear and even, faces match between shots, and nobody crosses the line by accident.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Where did you use a J-cut and why there?
- Which look did you choose and what feeling should it support?
- What would you shoot differently?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Colorist Guide
- R. Sharman, Moving Pictures, chapter on sound

#### Lab for this day

#### Flashcards

- What comes first, look or cut? → The cut.
- Target for dialogue? → Around -12 dB on the meter.
- What fills the gaps between lines? → Room tone.

## Settimana 5

### Giorno 25: Cut page and Source Tape

Week 5 overview: genre, prerequisites, limits, drill

Genre: Self-interview with B-roll, about 1 min (auto-intervista con B-roll)

Prerequisites (prerequisiti): Month 1 finished. Camera, tripod, phone as a recorder, a quiet room.

#### Core theory and causal logic

- Source Tape shows every clip of a bin as one strip. BM Reference Manual 18, part 4 (Cut page) · Source Tape · VERIFIED
- B-roll adds meaning to what is said. Lumen Learning · B-roll · VERIFIED
- A separate recording is matched by timecode or by waveform. BM Reference Manual 18.6, sync · Syncing audio · VERIFIED
- Subtitles: two short lines, on screen long enough to read. UCL handout · handout · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- A face in front of a bright window forces a choice between a clipped background and a dark face, so change position before recording. UNVERIFIED · query: source on backlit subjects
- Enlarging a shot (Close Up) loses detail. UNVERIFIED · query: how much enlargement a 4K file allows in this course

#### Error-driven diagnostic drill

Move the phone sound a few frames out of sync on purpose, listen, then repair it.

#### Where you are

You have edited on the Edit page for four weeks. Today you meet the Cut page, which was designed for speed. It is the same project seen through a second door.

#### 1. Theory, and why

**A page made for speed**

> “The Cut page is a focused environment for fast editing.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

> “The cut page is perfect for projects with tight deadlines that you must turn around quickly.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The Edit page gives you every tool. The Cut page gives you fewer, placed so that the common moves (find a piece, mark it, add it) take fewer clicks. You choose the page by the job: fast assembly here, fine work wherever you feel at home.

**Two timelines at once**

> “the Timeline is divided into an Upper Timeline at the top, and a larger and more detailed Timeline Editor” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

In plain words: The upper strip always shows the whole video. The lower one shows the area around the playhead, enlarged. You never have to zoom in and out: you look up to know where you are, and down to work.

**Source Tape: all your footage as one strip**

> Source Tape: “Using this option, every single clip in the currently open bin, and any subfolders in that bin” is shown together. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

> “The media pool immediately switches to a flattened view, to show you all the footage currently in your project.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Normally you open one clip, look, close it, open the next. With Source Tape every clip is glued end to end, and you move through all of them with one movement. This matters because choosing is the slow part of editing: seeing everything in a row lets you compare.

**Mark a piece and append it**

> “Rather than adding a clip in its entirety, you can add a specific part of a clip using In and Out points.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Append: “The position of the playhead is ignored; incoming clips are always placed after the last clip” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

In plain words: In (I) is where the piece starts, Out (O) is where it ends. Append puts that piece at the end of the timeline. So the order in which you append is the order of the story, and you do not need to place the playhead anywhere.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Mark the start and end of a piece | I and O | Manufacturer |
| Add the piece at the end | Append edit | Manufacturer, v18 |
| Overwrite from the Cut page | F10 (there is no button for it) | Manufacturer, v18 |
| Add it at the nearest cut | Smart Insert | Manufacturer, v18 |
| Stack it above, at the playhead | Place On Top | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open your coffee project. Click the Cut page icon at the bottom.
2. Above the Media Pool, choose Source Tape.
3. Drag through the tape. Press I at the start of a good piece and O at its end.
4. Click the Append button.

Not verified: craft habits

- Watch all the footage once in Source Tape before adding anything.
- My suggestion: build the rough order on the Cut page, then refine wherever you are comfortable.

Looked for, not verified

- The manual says that some Cut page edit buttons have keyboard shortcuts. A full list of those keys was not found in the passages read.

#### 3. Practice

Make a new timeline from the ten coffee clips of week 1, using only Source Tape, I, O and Append. Take at least eight pieces. Time yourself and compare with day 2.

Done when: you have a rough cut and never double-clicked a clip to open it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does Source Tape show?
- Where does Append put a piece?
- What is each of the two timelines for?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- What is Source Tape? → All the clips of the bin shown as one strip.
- Where does Append put a clip? → After the last clip.
- Smart Insert uses which point? → The edit point closest to the playhead.
- What is Place On Top for? → Laying a clip over others, for example a cutaway.

### Giorno 26: B-roll

#### Where you are

Yesterday you assembled fast. Today you learn what to put on top of a speaking person, and why.

#### 1. Theory, and why

**What B-roll is**

> “The term “B-roll” is now limited to secondary footage that adds meaning to a sequence.” (Lumen Learning, B-roll (text adapted from Wikipedia, CC BY-SA))

> “B-roll, which is secondary footage that illustrates what he or she is discussing.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The main footage (A-roll) is the person speaking. B-roll is everything you show while they speak: hands, objects, the place, the action they describe. The key words are “adds meaning”: a pretty shot with no link to the words is decoration.

**It hides the stumbles**

> Cutting away to B-roll “can also be used to hide verbal or physical tics” (Lumen Learning, B-roll (text adapted from Wikipedia, CC BY-SA))

> Summary: If the camera moves less than 30 degrees between two shots, the edit jumps abruptly. (Purdue University course notes, montage and continuity)

In plain words: When you remove a stumble from an interview, the two halves show the same face from the same place, so the head jumps. Put a B-roll shot exactly over that cut: the voice keeps going, and the viewer never sees the jump.

**It goes on a track above**

> “Tracks 2 and above are intended for “B-roll,” which is additional footage you stack on top of other clips” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

> “Another use for the Place on Top edit is to add cutaways to what Chris is saying.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Track 1 carries the person and their voice. A clip on track 2 covers the picture only for as long as it lasts, while the voice below continues. When it ends, the face comes back by itself.

**The pairing changes the meaning**

> Summary: The Kuleshov effect: the same shot of an actor is read as a different emotion depending on the shots placed around it. (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: The same sentence, “I was nervous”, feels different over tapping fingers than over a calm window. You are not only covering a cut: you are telling the viewer how to hear the words.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a cutaway over the voice | Place On Top | Manufacturer |
| Insert a shot between two sentences | Smart Insert | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Put the speaking clip on the timeline first and cut out the stumbles.
2. In the Media Pool or Source Tape, mark a few seconds of a B-roll clip with I and O.
3. Put the playhead just before a jump, then use Place On Top.
4. Trim the upper clip so that it covers the cut; lower or remove its sound if it distracts.

Not verified: craft habits

- Keep a B-roll shot on screen about 2 to 4 seconds, then judge by eye.
- Shoot each object three ways: wide, medium, close.
- Record each B-roll shot for 10 seconds, so there is room to trim.
- Let the face be seen at the most personal sentences.

#### 3. Practice

Record yourself talking for 30 seconds about something you made, stumbles included. Cut the stumbles. Then cover every jump with a B-roll shot that matches the words.

Done when: played from start to end, you cannot point to the places where you cut the speech.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What makes a shot B-roll and not decoration?
- Why does removing a stumble create a jump?
- Which track does B-roll go on?

#### Sources for this day

- Lumen Learning, B-roll (text adapted from Wikipedia, CC BY-SA)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Purdue University course notes, montage and continuity
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy)
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing

#### Lab for this day

#### Flashcards

- B-roll is… → secondary footage that adds meaning.
- A-roll is… → the main footage, here the speaker.
- What can B-roll hide? → Jumps left by removing stumbles.

### Giorno 27: Syncing separate audio

#### Where you are

A microphone far from your mouth records the room as much as your voice. Today you record the voice separately and join it to the picture.

#### 1. Theory, and why

**Why record the sound apart**

> “The main job of location sound recordists is to isolate dialogue and shut out every other sound.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: The camera sits a metre or two from you, so its microphone hears the room, the fridge and the echo. A phone placed near your mouth, out of the frame, hears mostly you. Two recordings of the same moment then have to be lined up.

**Timecode or waveform**

> Summary: By default the clips are matched by timecode; you can instead base the match on audio waveform analysis. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “If you don't have matching timecode in the audio and video source clips you're syncing”, the manual turns to the waveforms. (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy))

In plain words: Timecode is a clock stamped on each file. It only helps if both devices share the same clock, and your phone and your camera do not. So you use the waveforms: the drawing of loud and quiet moments.

**Keep recording sound on the camera**

> “DaVinci Resolve can use waveform syncing to compare the audio waveforms of your audio and video source files” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy))

In plain words: A comparison needs two sides. The camera sound may be poor, but it is the reference that says where the phone sound belongs. If you switch the camera microphone off, there is nothing to compare with.

**Replace or add**

> Summary: “Based on Waveform” replaces the clip's camera audio with the synced audio. “Based on Waveform and Append Tracks” keeps the camera audio and adds the new sound on a separate track. (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy))

In plain words: Choose “and Append Tracks” while you learn: you keep both, you can listen to the difference, and you mute the camera track when you are sure.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Sync video clips with a separate recording | Select them, right-click, Auto Sync Audio, Based on Waveform and Append Tracks | Manufacturer, v18.6 |
| Sync several cameras on the Cut page | Select the clips, click Sync Clips | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Start the camera, then the phone recorder. Clap once in view of the camera.
2. Copy the phone file to your project folder and import it.
3. In the Media Pool select the video clip and the sound file together.
4. Right-click, Auto Sync Audio, Based on Waveform and Append Tracks.
5. Play: the clap and the sound of the clap must happen together.

Not verified: craft habits

- A clap gives a sharp peak that is easy to see and to check.
- Leave the phone in the same place during the whole take.
- Put the phone in flight mode so that nothing interrupts the recording.

Looked for, not verified

- Whether your phone records a file format that Resolve Free reads: test one short recording first.

#### 3. Practice

Record 20 seconds with camera and phone together, with a clap. Sync them. Then listen to the camera track alone and the phone track alone.

Done when: lips and words match, and you can say which track you kept and why.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why is waveform the right choice for you?
- Why keep the camera microphone on?
- What does “Append Tracks” keep?

#### Sources for this day

- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy)

#### Lab for this day

#### Flashcards

- Timecode is… → a clock stamped on the file.
- Waveform sync compares… → the loud and quiet moments of two recordings.
- Why clap? → It makes a sharp point to check.

### Giorno 28: Titles

#### Where you are

Your video has pictures and a clean voice. Today you add words on screen: who is speaking and what this is about.

#### 1. Theory, and why

**Where the titles are**

> “The titles browser contains a number of basic titles and more advanced Fusion title templates” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The Titles category includes six basic title templates at the top of the Effects Library” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A title is a clip that Resolve draws for you. The basic ones are enough here. Fusion titles are animated templates; in this course Fusion is only used for repair work, so keep to the basic ones.

**A title is a clip on the timeline**

> “You can add a title to the Timeline by opening the Titles Browser and dragging and dropping titles into the Timeline” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy))

In plain words: Because it is a clip, everything you know applies: you move it, trim its length, and put it on a track above the picture so that the picture shows behind it. Day 75 gives the safe margins for text and how to show them in the viewer.

**Readable before beautiful**

> Written about subtitles: “Must be on screen long enough to read.” (University College London, subtitle handout v1.3)

In plain words: A title nobody can finish reading is worse than none. The same test applies to any text on screen: read it aloud twice, slowly, and keep it at least that long. Put it where the picture behind is calm and dark enough.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a title | Open the Titles browser and drag a title to the timeline | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Titles browser and drag “Text” onto the track above your first shot.
2. Select the title; in the Inspector type the words, choose font, size and position.
3. Drag its edge to set how long it stays.

Not verified: craft habits

- One font for the whole video.
- Keep text well inside the edges of the frame.
- Name in the lower part of the frame, away from the face.

#### 3. Practice

Add an opening title of at most five words and a name line when you first appear. Show the video to someone once and ask them to repeat both.

Done when: they can repeat both texts after one viewing.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why is a title treated like a clip?
- How do you test the duration?
- Why keep text away from the edges?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy)
- University College London, subtitle handout v1.3

#### Lab for this day

#### Flashcards

- Where are titles found? → The Titles browser, or the Effects Library.
- Is a title a clip? → Yes: move and trim it like one.
- First quality of a title? → It can be read in time.

### Giorno 29: Manual subtitles

#### Where you are

Many people watch without sound, and some cannot hear it. Today you write subtitles by hand, the only way in the free version.

#### 1. Theory, and why

**A track for subtitles**

> “DaVinci Resolve supports subtitles and closed captioning in sophisticated ways” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Subtitles and closed captioning (mirrored copy))

> Summary: Creating captions automatically from the audio needs DaVinci Resolve Studio. (University of Texas at Austin wiki, DaVinci Resolve Studio only: auto caption and subtitle workflow)

In plain words: Subtitles live on their own kind of track, separate from the video tracks, so you can change their look all together or export them. Automatic captions are [STUDIO-ONLY]. Free workaround: type them by hand, or import a .srt text file. You add the empty track yourself; final delivery of subtitles comes back on day 146.

**How fast people read**

> The rate “should not normally exceed 140 words per minute” for programmes prepared in advance. (BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy))

In plain words: This is a little over two words each second. You may speak faster than that. Then the subtitle must stay a bit longer, or carry fewer words with the same meaning.

**Short lines, two at most**

> “Avoid 3 lines or more text at a time. Maximum subtitle length of 2 lines is recommended.” (University College London, subtitle handout v1.3)

> A line holds “roughly 32 or 34 characters per line.” The same guide allows up to three lines. (BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy))

In plain words: The eye has to read and still watch the picture. [CONFLICT]: the BBC guide (2009, old) allows three lines, the UCL handout two. In this course: two lines, at most 34 characters each.

**Timing and line breaks**

> “subtitle appearance should coincide with speech onset.” (BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy))

> “The ideal line-break will be at a piece of punctuation like a full stop, comma or dash.” (BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy))

In plain words: Show the words when the voice starts them. Break where a person would take a breath, so that each line makes sense by itself.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a subtitle track by hand | Right click a track header, Add Subtitle Track | Manufacturer, v18 |
| Use a ready subtitle file | Import the .srt into the Media Pool, then add it to the timeline | Manufacturer, v18.6 |
| Change the look of all subtitles | Select the subtitle track header, Inspector, Track panel | Manufacturer, v18.6 |
| Change one subtitle | Move and resize it like other clips | Manufacturer, v18.6 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. On the Edit page, right-click a track header and add a subtitle track.
2. Right-click the subtitle track and add a subtitle; type the words in the Inspector.
3. Drag its start and end to fit the voice.
4. Play, listen and read at the same time.

Not verified: craft habits

- Write what was said; remove only the stumbles.
- Check once with the sound off.

#### 3. Practice

Subtitle 30 seconds of your speech. Check each subtitle with the tool below. Then watch without sound.

Done when: no subtitle breaks a limit and the video is understandable without sound.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is Studio-only here?
- How many lines and characters?
- What do you do if you speak too fast?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Subtitles and closed captioning (mirrored copy)
- University of Texas at Austin wiki, DaVinci Resolve Studio only: auto caption and subtitle workflow
- BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy)
- University College London, subtitle handout v1.3
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 52, Subtitles and Closed Captioning (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Importing and styling subtitles (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Editing subtitle clips (mirrored copy)

#### Lab for this day

#### Flashcards

- Maximum lines here? → Two.
- Characters per line? → About 32 to 34.
- Reading speed limit? → 140 words per minute.
- Auto captions in Free? → No: Studio only.

### Giorno 30: Self-interview with B-roll

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 20 min | Set camera and phone, test the sound, write notes |
| 40 min | Record the answers and at least six B-roll shots |
| 60 min | Sync, cut, B-roll, title, subtitles, export |

#### Where you are

Day 6 of week 5. You interview yourself, cover the speech with B-roll and deliver about one minute.

#### 1. Theory, and why

**Decide where you look**

> “Remind your interview subject where their eye line will be (to you or to camera).” (University of Saskatchewan, Video Production Basics, Interviews)

In plain words: Looking into the lens speaks to the viewer directly. Looking just beside it, as if someone asked you a question, feels like a conversation being observed. Both work; choose before you record and keep it.

**Leave room to look into**

> Speaking from one side of the frame, following the rule of thirds, gives “a complementary amount of speaking room”. (University of Saskatchewan, Video Production Basics, Interviews)

In plain words: If you look to the right of the camera, sit on the left third of the frame, so the empty space is where you are looking.

**Plan the B-roll before recording**

> Interview clips “can be edited together with B-roll and other footage in your final production.” (University of Saskatchewan, Video Production Basics, Interviews)

In plain words: Write your answers as short notes, and next to each the picture that will cover it. Then you shoot exactly what you need, instead of hunting for it in the edit.

**Protect the sound**

> “Room tone recordings can be used to fill in those gaps and match the sound floor of the recorded dialogue.” (R. Sharman, Moving Pictures, chapter on sound)

> “Normal spoken dialogue should average around -12 dB on the meter.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Record 30 seconds of silence in the same room. After cutting stumbles, that silence fills the holes. Then check that your voice sits around -12 dB.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Sync the voice | Auto Sync Audio, Based on Waveform and Append Tracks | Manufacturer, v18.6 |
| Add B-roll | Place On Top | Manufacturer |
| Read the level | Meters in the Mixer | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Set the camera on a tripod, 25p, 1/50, fixed white balance.
2. Phone near your mouth, out of frame; record; clap; answer.
3. Shoot at least six B-roll shots.
4. Import, sync, cut stumbles, add B-roll, title and subtitles, set the level, export.

Not verified: craft habits

- Answer each question twice and keep the better take.
- Start each answer by repeating the subject, so it makes sense without the question.
- Use face or eye detection autofocus and check focus on a short test first.

#### 3. Practice

Questions: why did you start learning this? What was hardest? What will you make next? Keep about one minute of answers, at least four B-roll shots, one title and subtitles. Send me the video and five lines on your choices.

Done when: voice synced and clear, every jump covered, texts readable, about one minute.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Where did you look and why?
- Which B-roll shot adds the most meaning?
- What did you have to cut?

#### Sources for this day

- University of Saskatchewan, Video Production Basics, Interviews
- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy)

#### Lab for this day

#### Flashcards

- Eye line choices? → Into the lens or just beside it.
- Why room tone? → To fill the holes left by cuts.
- Voice level? → Around -12 dB on the meter.

## Settimana 6

### Giorno 31: Waveform and histogram

Week 6 overview: genre, prerequisites, limits, drill

Genre: Five clips matched to one another (uniformare 5 clip)

Prerequisites (prerequisiti): Week 5 finished. Five different light situations and one white sheet.

#### Core theory and causal logic

- Scopes show the levels stored in the data. BM Reference Manual 18, ch. 10 · Video scopes · VERIFIED
- Lift, Gamma, Gain and Offset move different tones. BM Colorist Guide 20 · Lesson 1 · VERIFIED
- Contrast works around the pivot. BM Reference Manual 18, ch. 10 · Contrast and Pivot · VERIFIED
- Matching can start from one hero shot. BM Colorist Guide 20 · Lesson 2 · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Detail clipped on set does not come back. BM Beginner's Guide 17 · § n/r · VERIFIED
- Two clips lit with different colors of light may not match fully in an 8-bit file. UNVERIFIED · query: source on white balance correction limits for 8-bit files

#### Error-driven diagnostic drill

Make one shot darker and warmer with the controls, reset your eyes for a minute, then bring it back using only the scopes.

#### Where you are

You already balanced shots by eye and with a first look at the waveform. This week the scopes become your measuring tools.

#### 1. Theory, and why

**Measure, do not only look**

> “DaVinci Resolve has a set of five real-time video scopes that you can use to monitor the internal data levels” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> “the scopes display the standard Waveform, Parade, Vectorscope, and Histogram graphs” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Your eye adapts to what it sees, and every screen shows color a little differently. A scope draws the numbers inside the file, so it reads the same on any screen and at any hour.

**The waveform: brightness from left to right**

> “The waveform video shows you the luminance (brightness) values of an image on the vertical axis” (Video Production Handbook (City College of San Francisco), 16.5, Video scopes for post-production)

> Summary: On the waveform black sits at the bottom and white at the top. Where the three color channels overlap, the trace looks white, a sign of neutral values. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: Think of each column of the graph as the same column of your picture. A bright window on the right of the frame shows as a high trace on the right of the graph. Height is brightness.

**The histogram: how many pixels at each tone**

> “Displays a statistical analysis of how many pixels of each color channel lie at each percentage of tonality” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Summary: The width of the graphs shows the contrast of the image. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Here left to right is no longer a place in the picture: it runs from black to white. A tall hill on the left means many dark pixels. It tells you how much, not where.

**Where the limits are**

> Summary: Dragging the Gain master wheel to the right lightens the brightest values until they clip. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Touching the top or the bottom means the values have run out: two different brightnesses become the same number. Rec.709 8-bit ceiling: if the camera already recorded a flat white, no control brings the detail back.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Open the graphs | Scopes: Waveform, Parade, Vectorscope, Histogram | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Color page.
2. Click the Scopes button in the bar under the viewer.
3. Choose Waveform, then Histogram, from the menu of the scope window.
4. Move through your clips and watch the graphs change.

Not verified: craft habits

- Guess where the trace will be before you look. It trains your eye.
- Look at the picture first, then at the graph, then at the picture again.

#### 3. Practice

Take a bright clip, a dark clip and a normal one. For each, say where the trace will be before opening the scope, then check with the waveform and the histogram.

Done when: you can point at a part of the waveform and say which part of the picture it is.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does height mean on the waveform?
- What does left to right mean on the histogram?
- Why can clipped detail not return?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Video Production Handbook (City College of San Francisco), 16.5, Video scopes for post-production
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20

#### Lab for this day

#### Flashcards

- Vertical axis of the waveform? → Brightness.
- Histogram counts… → pixels at each tone.
- A flat line at the top means… → clipped highlights.

### Giorno 32: Parade and vectorscope

#### Where you are

The waveform told you about brightness. Today two graphs tell you about color.

#### 1. Theory, and why

**The parade: three waveforms side by side**

> “The Parade scope shows separate waveforms side by side that analyze the strength of individual video signal components.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> “The Parade scope graphs each color channel individually.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Red, green and blue each get their own waveform of the same picture. Where something is white or gray in reality, the three should reach about the same height.

**Black and white points**

> Summary: Comparing the bottoms and the tops of the three graphs shows how the black and white points of the channels differ. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: If the red top stands higher than the blue top on a white sheet of paper, the picture is warm. If the blue bottom floats above the others, the shadows are bluish. Balancing means bringing tops with tops and bottoms with bottoms.

**The vectorscope: hue and saturation**

> “Measures the overall range of hue and saturation within an image.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Summary: The distance from the centre is saturation and the angle is hue. A graph pushed to one side shows a color cast. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: It is a color wheel seen as a map. Gray, black and white sit in the middle. The stronger a color, the farther out. It ignores brightness: that is the waveform's job.

**A guide for faces**

> On the vectorscope, the skin tone line is “the prominent bold line at "11 O'Clock" on the graph.” (Video Production Handbook (City College of San Francisco), 16.5, Video scopes for post-production)

> “Show Skin Tone Indicator checkbox shows a line at the traditional Inphase angle that is useful as a general guidepost for average skin tone hue.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 125, Viewers, Monitoring, and Video Scopes (mirrored copy))

In plain words: When a face fills part of the frame, its cloud of points should lie along this line. Use it as a guide, then trust your eyes on the face: people are not identical.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| See the channels separately | Parade scope | Manufacturer |
| See hue and saturation | Vectorscope | Manufacturer, v18 |
| Show the skin line | Vectorscope settings, Show Skin Tone Indicator | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. In the scope window choose Parade and read a white object.
2. Choose Vectorscope.
3. In the scope settings, turn on the skin tone indicator.

Not verified: craft habits

- Film a white sheet for one second at the start of each light setup.
- Judge the parade on things you know are neutral, not on the whole picture.

#### 3. Practice

Film a white sheet and your hand under a warm lamp and then by the window, with the same white balance. Compare parade and vectorscope.

Done when: you can say from the graphs alone which of the two clips is warmer.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What should match for a gray object?
- What is in the centre of the vectorscope?
- What is the 11 o’clock line for?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Video Production Handbook (City College of San Francisco), 16.5, Video scopes for post-production
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 125, Viewers, Monitoring, and Video Scopes (mirrored copy)

#### Lab for this day

#### Flashcards

- Parade shows… → one waveform per color channel.
- Distance from the centre means… → saturation.
- Where is the skin line? → At about 11 o’clock.

### Giorno 33: Primaries: Lift, Gamma, Gain, Offset

#### Where you are

Now you act on what you measure. Four controls do most of the work of a balance.

#### 1. Theory, and why

**Lift: the black point**

> “Lets you adjust the perceived shadow density of the image by altering the black point of the image.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Summary: Lift works on the shadows, Gamma on the midtones, Gain on the highlights and Offset on the whole image. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: Lift moves the darkest values most and hardly touches white. On the waveform the bottom of the trace moves while the top almost stays.

**Gamma and Gain**

> Gamma: “Lets you adjust the overall perceived lightness of the image.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Gain: “Lets you adjust the lightness of the highlights by altering the white point of the image.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Gain is the mirror of Lift: it moves the top, hardly the bottom. Gamma moves the middle, where faces usually are, and leaves both ends almost still.

**Offset: everything together**

> “Acts as a global adjustment to image lightness, an operation sometimes referred to as setup…” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Offset slides the whole trace up or down without changing its shape. It is the first tool when the whole picture is simply too dark or too bright.

**Brightness below, color inside**

> “The Master Wheels located below the Color Balance controls let you precisely modify image contrast…” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Each wheel has two parts. The circle, with its dot, pushes color. The roller under it changes brightness only. Black with Lift, white with Gain, then the middle with Gamma.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Move the darkest values | Lift master wheel | Manufacturer, v18 |
| Move the midtones | Gamma master wheel | Manufacturer, v18 |
| Move the brightest values | Gain master wheel | Manufacturer, v18 |
| Move the whole image | Offset | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Add a node for the balance and keep the waveform open.
2. Lower Lift until the bottom of the trace sits a little above the bottom line.
3. Raise Gain until the top sits a little under the top line.
4. Adjust Gamma until faces look right.
5. Check the parade and correct color with the wheel circles.

Not verified: craft habits

- Small moves, then compare with the node switched off.
- Return to Lift after Gain: the two influence each other a little.

#### 3. Practice

Balance one flat or dark clip with only these four controls. Note which you touched first and why. Switch the node off and on.

Done when: blacks are deep but not glued to the bottom line, whites bright but not flat.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which control moves the whole trace?
- Which one for faces?
- What is under each color wheel?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20

#### Lab for this day

#### Flashcards

- Lift sets the… → black point.
- Gain sets the… → white point.
- Offset changes… → the whole image together.

### Giorno 34: Contrast and Pivot

#### Where you are

A balanced picture can still look flat. Today you control how far apart dark and bright are, and around which value.

#### 1. Theory, and why

**Contrast is a distance**

> “This one parameter lets you increase or reduce the distance between the darkest and lightest values…” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> “The contrast adjustment works by increasing the shadows and highlights by an equal amount.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Raising contrast pushes dark values down and bright values up. It gives separation, and at the same time it pushes both ends towards clipping.

**The pivot is the point that stays**

> “Changes the center of tonality about which dark and bright parts of the image are stretched or narrowed…” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Picture a ruler held at one point and stretched. That point stays still and everything else moves away from it. Values below the pivot get darker, values above get brighter.

**Choose it by the picture**

> Summary: Lower pivot values suit darker images and higher values suit lighter ones. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Summary: With Contrast at 1.0 the pivot has no effect. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: In a dark scene a high pivot would push almost everything into black. Move the pivot down there. Watch the face while you drag the pivot: keep the value where it does not change much.

**One control or two**

> Summary: The Lift and Gain master wheels set the black point and the white point separately. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Contrast moves both ends with one gesture around the pivot. Lift and Gain let you move each end alone. Use contrast when both ends need the same help.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Stretch or narrow the tones | Contrast, in the Primaries palette | Manufacturer, v18 |
| Choose the still point | Pivot | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. After the balance, keep the waveform open.
2. Raise Contrast a little.
3. Drag Pivot left and right and watch the middle of the picture.
4. Stop before the trace flattens at top or bottom.

Not verified: craft habits

- Less than you think: compare with the node off after a short break.

#### 3. Practice

Take a dark, a normal and a bright clip. Give each contrast 1.3 and find the pivot that keeps the face as it was.

Done when: you can explain why the three pivot values are different.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What stays still when you change contrast?
- Which way do you move the pivot for a dark shot?
- What happens at contrast 1.0?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20

#### Lab for this day

#### Flashcards

- Contrast changes… → the distance between dark and bright.
- Pivot is… → the value that stays still.
- Pivot for a dark image? → Lower.

### Giorno 35: Log Wheels

#### Where you are

Lift, Gamma and Gain overlap widely. Sometimes you want to touch only the deepest shadows or only the brightest parts.

#### 1. Theory, and why

**A second set of wheels**

> Summary: The Shadow, Midtone and Highlight wheels of the log controls work independently of Lift, Gamma and Gain and behave very differently. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> Summary: The log wheels act on narrower ranges and affect the other tones much less than the color wheels do. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: With Gain you move the highlights and drag part of the midtones along. With the log Highlight wheel you stay mostly inside the bright region.

**Where a range ends**

> Low Range: “Moves the border where the Shadows and Midtones meet.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

> High Range: “Moves the border where the Midtones and Highlights meet.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: You decide what counts as shadow or highlight. Lower Low Range and the shadow wheel touches only the darkest parts; the midtone region grows.

**Balance first, then this**

> “The first phase of color grading a project is to balance or normalize every shot,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Log wheels are a fine brush. Use them after the picture is balanced, for a targeted change: cool the deepest shadows, warm a bright sky.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Change where shadows end | Low Range | Manufacturer, v18 |
| Change where highlights start | High Range | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. In the Primaries palette, switch from the color wheels to the log wheels (menu of the palette).
2. Push the Shadow wheel gently towards blue.
3. Change Low Range and watch which parts follow.
4. Zoom in on smooth areas and look for steps.

Not verified: craft habits

- Move further than needed to see what is touched, then come back.

Looked for, not verified

- Rec.709 8-bit ceiling: a strong push on a narrow range may show steps or coloured blotches in smooth areas. This is my explanation, not a quoted rule: check at full size.
- A manufacturer statement on how far 8-bit footage can be pushed: not read.

#### 3. Practice

Warm only the highlights of one shot, first with Gain and then with the log Highlight wheel. Compare the faces and the shadows.

Done when: you can show one area that Gain changed and the log wheel left alone.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- How do log wheels differ from Gain?
- What does High Range move?
- Why check smooth areas?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Three log wheels? → Shadow, Midtone, Highlight.
- Low Range moves… → the border between shadows and midtones.
- When do you use them? → After the balance, for targeted changes.

### Giorno 36: Match 5 clips

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 40 min | Shoot 5 clips in different light, white sheet in each setup |
| 60 min | Balance the hero shot, match the other four |
| 20 min | Export, watch, take screenshots of the parade |

#### Where you are

Day 6 of week 6. Five clips shot in different light must look like one day in one place.

#### 1. Theory, and why

**What matching is**

> “This process of blending the look and feel of two or more shots is called shot matching.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The viewer should not notice that the shots were recorded at different times. Matching is not making them identical: it is removing the differences that pull attention.

**Start from one hero shot**

> A wide shot “is likely to have the best overall representation of light sources and shadow tones.” (Blackmagic Design, DaVinci Resolve 18 Colorist Guide)

> Summary: One approach: balance all the shots and then adjust the ones that differ, or match every shot to a single hero shot. (Blackmagic Design, The Colorist Guide to DaVinci Resolve 20)

In plain words: Choose the shot that shows the most of the place and looks best. Finish its balance. Every other shot then has one target, and errors do not pile up from shot to shot.

**Compare with the scopes**

> Summary: The manual says these tools make it easier to match the color and exposure of every clip in a scene. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: Brightness first, on the waveform: blacks to blacks, whites to whites. Color second, on the parade. Saturation last, on the vectorscope. Faces are the final check, by eye.

**An automatic start**

> The Auto Color command “provides a quick way to automatically balance the blacks and whites of a clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy))

In plain words: It can give a starting point, also from the A button in the Primaries palette. It does not know which shot is your hero, so always compare afterwards.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Automatic first balance | Auto Color, or the A button in the Primaries palette | Manufacturer, v18 |
| Compare the channels | Parade scope | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Choose the hero shot and balance it.
2. Click each other clip and compare its parade with the hero.
3. Correct brightness with Offset, Gain and Lift, then color with the wheels.
4. Play the five clips in a row without stopping.

Not verified: craft habits

- Jump back and forth between hero and clip several times.
- Judge the sequence while playing, not only on stills.

Looked for, not verified

- Holding a still of the hero next to the current clip: it is taught in week 19 (Gallery, stills and wipe).

#### 3. Practice

Shoot 5 clips of the same object or person in different light: window, shade, lamp, evening, mixed. Include the white sheet once per setup. Match them all to the best one and send me screenshots of the parade before and after, and the video.

Done when: played in a row, no clip jumps out in brightness or color.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why one hero shot?
- In which order do you compare?
- What does Auto Color not know?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Colorist Guide
- Blackmagic Design, The Colorist Guide to DaVinci Resolve 20
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)

#### Lab for this day

#### Flashcards

- What is shot matching? → Blending the look of two or more shots.
- Which shot is a good hero? → Often the wide shot.
- First thing to match? → Brightness.

## Settimana 7

### Giorno 37: Frequencies and levels

Week 7 overview: genre, prerequisites, limits, drill

Genre: Voice clean-up, before and after (pulizia della voce, prima e dopo)

Prerequisites (prerequisiti): Week 6 finished. Headphones, a fan or another steady noise.

#### Core theory and causal logic

- Human hearing covers about 20 Hz to 20 kHz. From Ear to Engineer · Frequency spectrum · VERIFIED
- A high-pass filter lowers what is below its cutoff. Videomaker · filters · VERIFIED
- Noise reduction takes an estimate of the noise away from the sound. BM Fairlight guide 17 · Noise Reduction · VERIFIED
- Loudness is measured in LUFS; the broadcast target is -23. EBU R 128 · target level · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- A recording that reached 0 dBFS is cut flat and cannot be rebuilt by these tools. Wikipedia, dBFS · 0 dBFS · VERIFIED
- A very noisy recording cannot be cleaned without damaging the voice. UNVERIFIED · query: a measured limit for noise reduction

#### Error-driven diagnostic drill

Push the noise reduction far too high, listen to the damage, then find the point where it starts.

#### Where you are

For six weeks you set levels. This week you learn what is inside a sound, so that you can change one part of it and leave the rest.

#### 1. Theory, and why

**Sound is made of frequencies**

> “the human ear is sensitive to sound frequencies ranging from 20 Hz to 20,000 Hz (20 kHz)” (G. Dunbar, Understanding Sound From Ear to Engineer, Frequency spectrum (Pasadena City College))

> “Audio frequencies are measured in Hertz (Hz) or thousands of Hertz, or kiloHertz (kHz).” (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: A frequency is how many times per second the air vibrates. Few vibrations sound low, many sound high. A voice is a mixture of many frequencies at once, which is why two people saying the same word sound different.

**Where a voice lives**

> Summary: Fundamentals: men about 80 to 160 Hz, women about 165 to 255 Hz. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

> Summary: Clarity depends on about 100 to 300 Hz, intelligibility on about 1 to 3 kHz. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: The fundamental is the basic pitch of the voice. The consonants, which let you tell “bat” from “pat”, sit much higher. So a voice can be loud and still be hard to understand.

**Level is another thing**

> “The level of 0 dBFS is assigned to the maximum possible digital level.” (dBFS, Wikipedia)

> “Normal spoken dialogue should average around -12 dB on the meter.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Frequency says which pitch, level says how strong. In digital audio 0 is the ceiling: anything that reaches it is cut flat and distorts. That is why meters count downwards, with minus signs.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Watch the level | Audio meters in the Mixer | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Fairlight page.
2. Play a voice clip and watch the meters of the track and of the main output.
3. Listen with headphones and then with the phone speaker: note what disappears.

Not verified: craft habits

- Always listen on headphones when you clean a voice.
- Set a comfortable listening volume once and do not change it while judging.

#### 3. Practice

Use the tool below to hear five frequencies. Then record yourself saying one sentence close to the microphone and one from two metres. Describe the difference in words: which is boomy, thin, clear?

Done when: you can place a problem you hear (boom, hiss, rumble) in a frequency region.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the range of human hearing?
- Which region helps you understand words?
- What happens above 0 dBFS?

#### Sources for this day

- G. Dunbar, Understanding Sound From Ear to Engineer, Frequency spectrum (Pasadena City College)
- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post
- dBFS, Wikipedia
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Hearing range? → 20 Hz to 20 kHz.
- Intelligibility region? → About 1 to 3 kHz.
- Maximum digital level? → 0 dBFS.

### Giorno 38: Equalizer

#### Where you are

Yesterday you learned the regions. Today you make one region louder or quieter with an equaliser.

#### 1. Theory, and why

**What an equaliser is**

> “The Fairlight page mixer includes a six-band parametric equalizer on each track,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Each clip also has a four-band EQ, complete with low-pass, high-pass, and parametric settings for fine tuning and problem-solving audio issues at the clip level.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy))

In plain words: An equaliser (EQ) is a set of volume controls, each for a region of frequencies. “Parametric” means that you choose for each band where it acts, how wide it is and how much it changes. The track equaliser changes everything on a track; each single clip also has its own, in the Inspector.

**Cut before you boost**

> Summary: The guide's rule of thumb is to “cut narrow and boost wide”, with changes of about 2 to 3 dB. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: To remove something ugly, use a thin band and take only that away. To add something pleasant, use a wide gentle band. Big boosts raise noise together with the voice and can reach the ceiling.

**The middle is delicate**

> “Be careful when cutting or boosting in this range as it is quite easy to lose or muddy subtle characteristics.” (Videomaker, The audio spectrum: understanding EQ and frequency)

In plain words: The midrange carries most of the voice. A small change there is very audible. Move little, then switch the EQ off and on to compare at the same volume.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Equalise a whole track | The equalizer of the track in the Fairlight mixer | Manufacturer |
| Equalise one clip | Edit page Inspector, Audio tab, Clip Equalizer (four bands) | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. On the Fairlight page, double-click the EQ area at the top of the voice track strip.
2. Turn one band on. Boost it by a lot and sweep it until the problem sounds worst.
3. Turn that boost into a small cut at the same place.
4. Switch the EQ off and on.

Not verified: craft habits

- Fix the worst problem first, then stop.
- If you cannot hear a difference, leave the band off.

#### 3. Practice

Take a voice clip. Find one boomy or harsh region by sweeping and reduce it by about 3 dB. Save a before and after export.

Done when: you can describe what the cut removed.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does parametric mean?
- Narrow or wide for a cut?
- Why compare with the EQ off?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy)
- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post
- Videomaker, The audio spectrum: understanding EQ and frequency

#### Lab for this day

#### Flashcards

- EQ stands for… → equaliser, volume by frequency.
- Bands on a Fairlight track? → Six.
- Cut… → narrow.

### Giorno 39: High-pass filter and rumble

#### Where you are

Some noise sits below the voice: traffic, table bumps, wind, a fridge. One filter removes much of it.

#### 1. Theory, and why

**What a high-pass filter does**

> “Hi-pass filters set a cutoff frequency; anything above is allowed to pass through, anything below is cut or reduced.” (Videomaker, The audio spectrum: understanding EQ and frequency)

In plain words: The name says what passes: the high ones. You choose the border. The reduction grows gradually below it, so it is a slope and not a wall.

**Why it helps a voice**

> “A low cut filter does wonders to reduce rumble and wind noise.” (Videomaker, The audio spectrum: understanding EQ and frequency)

> Summary: In its example the guide rolls off the bass below 85 Hz, because a voice is unlikely to have useful content under that point unless it is very deep. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: Below the voice there is mostly noise. Removing it also leaves more room under the ceiling, because low rumble uses level that you cannot really hear.

**Where it is in the equaliser**

> Summary: In the six-band equalizer, band 1 can act as a high-pass filter and band 6 as a low-pass filter. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: You do not need another plug-in. Turn on the first band of the track EQ and set its frequency.

**Hum is a different problem**

> Summary: A background hum is often caused by poor cable shielding or incorrect grounding. The De-Hummer plug-in treats it, and outside America the mains frequency to set is 50 Hz. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: Hum is a steady tone at the mains frequency and its multiples. A high-pass removes the lowest part of it, but the multiples sit inside the voice region, so a dedicated tool is used.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Remove lows below a border | Band 1 of the track equalizer as high-pass | Manufacturer, v17 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Turn on band 1 of the voice track EQ and choose the high-pass shape.
2. Start low and raise the frequency while the person speaks.
3. Stop when the voice starts to sound thin, then go back a little.

Not verified: craft habits

- Set it for each voice: a deep voice needs a lower border.
- Do not put the same filter on the music.

#### 3. Practice

Record one sentence while tapping the table. Filter it and find the highest border that does not thin your voice.

Done when: the taps are clearly quieter and your voice sounds like you.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What passes through a high-pass?
- Why not set it at 300 Hz?
- What tool is for hum?

#### Sources for this day

- Videomaker, The audio spectrum: understanding EQ and frequency
- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post

#### Lab for this day

#### Flashcards

- High-pass keeps… → the frequencies above the cutoff.
- Typical start for a voice? → About 85 Hz, then by ear.
- Mains frequency in Italy? → 50 Hz.

### Giorno 40: Noise Reduction

#### Where you are

A fan or air conditioner makes noise inside the same region as the voice. A filter cannot separate them. Noise reduction tries to.

#### 1. Theory, and why

**It subtracts a portrait of the noise**

> Summary: The Noise Reduction plug-in is described as based on spectral subtraction. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

> “Noise Reduction is just one of the exciting Fairlight FX plug-ins that come with DaVinci Resolve.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The plug-in estimates how much noise there is at each frequency, and takes that amount away from the sound. It works well on steady noise and badly on noise that keeps changing, like voices in the next room.

**Teach it, or let it find the voice**

> “Manual mode learns a “noise print” and extracts it from the overall signal.” (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

> “Auto Speech mode uses powerful algorithms and spectral analysis to detect and extract speech from the signal.” (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: Manual: play a stretch where nobody speaks and press Learn. Auto Speech: the plug-in recognises speech by itself. Try both and keep the more natural one.

**Too much is worse than some noise**

> “The main job of location sound recordists is to isolate dialogue and shut out every other sound.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: Strong reduction makes a voice watery or robotic, because parts of the voice are removed with the noise. Leave a little noise. The real solution is at the recording: switch the fan off or bring the microphone closer.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add the plug-in to a track | Fairlight FX, Noise Reduction | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Record a few seconds of the noise alone before you speak.
2. Drag Noise Reduction from the Effects Library onto the voice track.
3. Manual mode: play only the noise, click Learn, then click it again to keep it.
4. Play the voice and lower the reduction until it sounds natural.

Not verified: craft habits

- Always record the room alone for a few seconds.
- Compare with the plug-in bypassed, at the same volume.

Looked for, not verified

- Free version: the list of Studio features for version 18.5 marks picture noise reduction as Studio and does not list this audio plug-in. That is an absence in a list, not a promise: if yours is marked Studio, tell me.

#### 3. Practice

Record 20 seconds next to a fan: five seconds of silence, then speak. Clean it in both modes and keep two exports.

Done when: the fan is clearly quieter and the voice still sounds natural.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is a noise print?
- Which noise is easy to remove?
- What does too much reduction sound like?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- R. Sharman, Moving Pictures, chapter on sound

#### Lab for this day

#### Flashcards

- Manual mode needs… → a stretch with noise only.
- Best with what noise? → Steady noise.
- Sign of too much? → A watery or robotic voice.

### Giorno 41: Loudness in LUFS

#### Where you are

Two files can peak at the same level and one sound much louder. Today you measure loudness as ears feel it.

#### 1. Theory, and why

**Loudness is measured over time**

> Summary: Momentary loudness uses a 0.4 second window, short-term a 3 second window, and integrated covers the whole programme. (EBU Tech 3341, loudness metering, EBU Mode)

> “The integrated loudness over the duration of a programme.” (EBU Recommendation R 128, loudness normalisation (2014))

In plain words: A peak meter shows the highest instant. Loudness describes how strong the sound feels on average. The unit is LUFS; a difference of 1 LU is 1 dB.

**A target that everybody shares**

> The programme loudness “shall be normalised to a Target Level of -23.0 LUFS.” (EBU Recommendation R 128, loudness normalisation (2014))

In plain words: R 128 is the European broadcast standard. It is why programmes on television do not jump in volume. Web platforms have their own behaviour: for them I have not read an official figure, so none is given here.

**A limit for peaks**

> “Maximum Permitted True Peak Level of a programme during production (linear audio) shall be -1 dBTP.” (EBU Recommendation R 128, loudness normalisation (2014))

In plain words: True peak (dBTP) estimates the highest point of the real wave, also between samples. Keeping it under -1 leaves a margin for conversion to compressed formats.

**Reading it in Resolve**

> “Reset the Loudness meter and click the Start button.” (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

> “The levels are good, and the integrated loudness is within +/- 0.5 of the target -23 LUFS.” (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: The integrated value is only meaningful after the whole video has played from the beginning.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Measure the whole video | Reset the Loudness meter, click Start, play from the start | Manufacturer, v17 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Fairlight page and find the Loudness meter next to the mixer.
2. Reset it, press Start and play the whole timeline.
3. Read Integrated and True Peak.
4. Change the level of the main output or of the tracks and measure again.

Not verified: craft habits

- Balance the voices against each other first, measure loudness at the end.

Looked for, not verified

- A loudness target published by a web platform: not read.

#### 3. Practice

Measure your week 5 video. Write down integrated loudness and true peak. Bring it to -23 LUFS with peaks under -1 and export a second version.

Done when: both numbers are within the limits and nothing distorts.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which value covers the whole video?
- What is the R 128 target?
- What limit for true peak?

#### Sources for this day

- EBU Tech 3341, loudness metering, EBU Mode
- EBU Recommendation R 128, loudness normalisation (2014)
- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post

#### Lab for this day

#### Flashcards

- LUFS measures… → loudness.
- R 128 target? → -23 LUFS.
- True peak limit? → -1 dBTP.

### Giorno 42: Voice: before and after

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 20 min | Record next to a fan, with five seconds of noise alone |
| 70 min | High-pass, noise reduction, EQ, levels |
| 30 min | Loudness, two exports, screenshots |

#### Where you are

Day 6 of week 7. One recording made next to a fan, turned into a clear and even voice, with a before and after.

#### 1. Theory, and why

**What you are doing has a name**

> “Audio postproduction refers to the process of making a soundtrack for moving images.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The final master needs to sound great and meet delivery standards for loudness.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Two goals: it sounds good to a person and it measures correctly. Meeting the number with a damaged voice is a failure, and so is a lovely voice at half the level.

**A sensible order**

> “The main job of location sound recordists is to isolate dialogue and shut out every other sound.” (R. Sharman, Moving Pictures, chapter on sound)

In plain words: My order: high-pass first, so the next tools do not work on rumble. Then noise reduction, then small EQ moves, then levels, and loudness last because every earlier step changes it. The order is my recommendation, not a quoted rule.

**Honest comparison**

> Summary: The guide keeps its equalisation changes small, about 2 to 3 dB. (Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post)

In plain words: A louder version always seems better. Compare before and after at the same perceived volume, or you will only be judging the volume.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Clean | High-pass on EQ band 1, then Noise Reduction | Manufacturer, v17 |
| Verify | Loudness meter: integrated and true peak | Manufacturer, v17 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Record 45 seconds with a fan on: five seconds of silence, then speak.
2. Duplicate the timeline and keep one untouched.
3. High-pass, Noise Reduction, small EQ, levels.
4. Measure loudness, export both versions.

Not verified: craft habits

- Rest your ears for ten minutes before the final judgement.

#### 3. Practice

Deliver two files, before and after, and five lines: which noise, which tools, which values, what you could not fix. Send screenshots of the EQ, the noise reduction and the loudness meter.

Done when: the voice is clearer, the fan much quieter, -23 LUFS integrated, peaks under -1 dBTP.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why is loudness measured last?
- What did you give up to stay natural?
- What would you change when recording?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- R. Sharman, Moving Pictures, chapter on sound
- Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post

#### Lab for this day

#### Flashcards

- First step of the chain here? → High-pass.
- Last step? → Loudness measurement.
- Why compare at equal volume? → Louder seems better.

## Settimana 8

### Giorno 43: Proxies and cache

Week 8 overview: genre, prerequisites, limits, drill

Genre: Complete one-minute video (video completo di un minuto)

Prerequisites (prerequisiti): Weeks 5-7 finished. A second drive or enough free space for an archive.

#### Core theory and causal logic

- Proxies are lighter copies of the source files. BM Reference Manual 18.6, proxies · Proxy media · VERIFIED
- A .dra archive holds project and media. BM Reference Manual 18, setup · Archiving projects · VERIFIED
- A container holds streams; codecs compress them. MDN containers · containers · VERIFIED
- Higher bitrate: better quality, larger file. MDN video codecs · bit rate · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Exporting 8-bit footage at a higher bit depth adds no detail. UNVERIFIED · query: a source on up-converting 8-bit files
- Every lossy export loses something. MDN video codecs · lossy compression · VERIFIED

#### Error-driven diagnostic drill

Move one source file to another folder, watch the clip go offline, then put it back.

#### Where you are

You have finished videos with sound and color. This week is about the files: keeping playback smooth, keeping the project safe and sending out a good copy. Today, smooth playback.

#### 1. Theory, and why

**Proxies: light copies for editing**

> “Proxy Media is essentially more highly compressed (and potentially lower resolution) versions of your source media.” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Proxy media (mirrored copy))

> The manual links them to the originals “to make it easy to switch back and forth between the original and proxy media as your needs require.” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Proxy media (mirrored copy))

In plain words: Your computer struggles to decode heavy 4K files many times a second. A proxy is a small stand-in for each clip. You edit with it, and you switch back to the original before judging sharpness or color and before the final export.

**Render cache: compute once**

> “DaVinci Resolve can automatically render and cache such effects to your disk drive.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Choose Playback > Render Cache > Smart to set DaVinci Resolve to automatically cache computationally intensive effects” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Render cache (mirrored copy))

In plain words: Some effects are too slow to calculate while playing. Resolve can calculate them once, save the result, and play the saved file. If you change the effect, it is calculated again.

**Smart or User**

> “Choose Playback > Render Cache > User to set DaVinci Resolve to cache clips and effects that you manually choose” (Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Render cache (mirrored copy))

In plain words: Smart decides by itself. User waits for you to mark clips. Start with Smart. Proxies help when the files are heavy; the cache helps when the effects are heavy.

**Where they are written**

> “Proxy media format: Specifies the format in which proxy media files will be written.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

> Summary: By default proxies go into a Proxy folder next to the original media. The cache has its own location, set in Project Settings. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

In plain words: Both take disk space. They can be deleted and made again, so they do not need to be in your backup.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Make proxies | Select the clips, right-click, Generate Proxy Media | University page |
| Cache effects automatically | Playback > Render Cache > Smart | Manufacturer, v18.6 |
| Cache chosen clips | Playback > Render Cache > User | Manufacturer, v18.6 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Project Settings, Master Settings: choose a smaller proxy resolution.
2. In the Media Pool select the clips, right-click, Generate Proxy Media.
3. Switch the playback to proxies, then back to the originals.
4. Turn on Playback > Render Cache > Smart and watch the coloured line above the timeline.

Not verified: craft habits

- Check focus and color on the originals only.
- Delete cache files of finished projects to free space.

#### 3. Practice

Make proxies for five 4K clips. Play them with and without proxies and note the difference in smoothness and in sharpness. Add noise or blur to one clip and watch the cache work.

Done when: you can say which of the two tools solves which problem.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- When do proxies help?
- When does the cache help?
- Which files do you judge sharpness on?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Proxy media (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Render cache (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy)
- University of Texas at Austin wiki, DaVinci Resolve project setup, creating proxies

#### Lab for this day

#### Flashcards

- A proxy is… → a lighter copy used for editing.
- The render cache stores… → computed effects.
- Smart cache means… → Resolve chooses what to cache.

### Giorno 44: Project Archive

#### Where you are

A project file does not contain your videos. Today you learn the two ways of saving it outside Resolve, and which one survives a move to another computer.

#### 1. Theory, and why

**The project file alone**

> Exporting a project writes “a self-contained file with a .drp file suffix.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

> Summary: “Export Project” leaves out LUTs and stills. “Export Project With Stills and LUTs” includes them. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

In plain words: A .drp holds your decisions: cuts, color, sound settings. It is small because the video files stay where they were. Opened on another computer without them, the clips are offline.

**The archive carries the media**

> “An archive is a self-contained project that includes all its media.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “The resulting archive that is written is a directory with the .dra file extension.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

In plain words: A .dra is a folder that holds the project and a copy of every file it uses, even files from different drives. It is large, and it is the thing to keep when a project is finished.

**Check the space first**

> “choose a volume that's large enough to accommodate the size of all the media from the project…” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

In plain words: The archive is as big as all the material together. Look at the size of your media folder before you start.

**A backup you have not restored is a hope**

> Summary: To restore, right-click in the Project Manager and choose Restore, then select the .dra folder, or drag the folder into the Project Manager. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy))

In plain words: Restore it once, on a different folder, and play it. Then you know it works.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Export the project only | Project Manager, right-click, Export Project | Manufacturer, v18 |
| Archive with media | Project Manager, right-click the project, Archive | Manufacturer, v18 |
| Bring an archive back | Project Manager, right-click, Restore | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Close the project and open the Project Manager.
2. Right-click the project, Archive, choose a drive with enough space.
3. In the dialog leave proxies and cache out, then confirm.
4. Restore it under a new name and play the timeline.

Not verified: craft habits

- Archive on a different drive from the one with the originals.
- Name it with the date and the version.

#### 3. Practice

Export a .drp and make a .dra of your week 7 project. Compare their sizes. Restore the archive and check that no clip is offline.

Done when: the restored project plays with every clip present.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which one contains media?
- Why is the archive large?
- How do you prove a backup works?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- .drp holds… → the project, not the media.
- .dra holds… → project and media.
- How to test a backup? → Restore it and play.

### Giorno 45: Codecs and containers

#### Where you are

“Export an MP4” mixes two different things. Today you separate the box from the compression inside it.

#### 1. Theory, and why

**The container is the box**

> “A media container is a file format that encapsulates one or more media streams (such as audio or video) along with metadata, enabling them to be stored and played back together.” (MDN Web Docs, Media container formats)

In plain words: MP4 and MOV are containers. They hold a video stream, an audio stream and information about them. The extension of the file tells you the box, not what is inside.

**The codec is how the content is packed**

> “The format of audio and video media files is defined by multiple components, including the audio and/or video codecs used, the media container format (or file type), and optionally other elements such as subtitle codecs or metadata.” (MDN Web Docs, Media container formats)

In plain words: A codec encodes the picture or the sound to make it smaller, and decodes it to show it. H.264 is a video codec, AAC an audio codec. The same box can hold different codecs, which is why two MP4 files can behave differently.

**Most video codecs lose information**

> “Most video codecs are lossy, in that the decoded video does not precisely match the source.” (MDN Web Docs, Web video codec guide)

> “Thus, it's always a tradeoff of size versus quality.” (MDN Web Docs, Web video codec guide)

In plain words: Each export with a lossy codec throws a little away. So keep the camera originals and your archive, and export the small file from them, never from a previous export. Rec.709 8-bit ceiling: exporting to a higher bit depth does not add detail that the camera never recorded.

**Which box to use**

> “MP4 is a popular container today, as it supports several of the most-used codecs and is broadly supported.” (MDN Web Docs, Media container formats)

> Summary: QuickTime (MOV) was made by Apple and is no longer widely used on the web. (MDN Web Docs, Media container formats)

In plain words: For sharing: MP4 with H.264 and AAC. Keep MOV for when a program or a person asks for it.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Choose box and codec | Deliver page, Render Settings: Format and Codec | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Deliver page.
2. Look at Format (the container) and Codec (video), then the audio tab.
3. Change the format and see which codecs are offered.

Not verified: craft habits

- Write down container, codec and bitrate of every file you deliver.

Looked for, not verified

- The codec used inside your camera files: check the file properties, not read from a source here.
- Which codecs the free version offers on your computer: check the list in the Deliver page.

#### 3. Practice

Look at the properties of one camera file and one exported file. Write for each: container, video codec, audio codec, size.

Done when: you can explain why “MP4” alone does not describe a file.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is a container?
- What is a codec?
- Why not export from an export?

#### Sources for this day

- MDN Web Docs, Media container formats
- MDN Web Docs, Web video codec guide
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- MP4 is… → a container.
- H.264 is… → a video codec.
- Lossy means… → some information is thrown away.

### Giorno 46: Export presets

#### Where you are

You know what goes into the file. Today you save your choices as a preset, so that every delivery starts correct.

#### 1. Theory, and why

**What a preset is**

> “DaVinci Resolve configures the Render Settings to output a file that conforms to the destination's requirements” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> The Deliver page handles everything “from low-resolution editing proxies to the highest-quality master files”. (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: A preset is a saved set of export settings. Ready-made ones exist for common destinations. Your own preset saves time and avoids forgetting a setting at midnight.

**What a platform asks for**

> Summary: For uploads YouTube recommends MP4 with H.264, audio AAC-LC or Opus at 48 kHz, and the frame rate you recorded. (YouTube Help, recommended upload encoding settings)

> Summary: For 1080p standard range at 24, 25 or 30 frames per second it suggests about 8 Mbps; at 48, 50 or 60 about 12 Mbps. (YouTube Help, recommended upload encoding settings)

In plain words: These are upload figures: the platform compresses again. For your own master, use more. Keep 25 frames per second: changing the rate at export makes motion uneven.

**Master and copy**

> “Higher bit rates inherently lead to larger output files” (MDN Web Docs, Web video codec guide)

In plain words: Deliver two files: a high quality master to keep, and a lighter copy to send. They come from the same timeline with two presets.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Start from a ready preset | Deliver page, choose a preset at the top of Render Settings | Manufacturer |
| Keep your own | Render Settings Options menu, Save as New Preset | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Deliver page: choose a ready preset or Custom.
2. Set MP4, H.264, resolution, 25 frames per second, bitrate; audio AAC.
3. Save the settings as a new preset from the menu of Render Settings.
4. Add to Render Queue, then render.

Not verified: craft habits

- Put the date and the version in the file name.
- Watch the exported file from start to end.

#### 3. Practice

Create two presets, “master” and “send”. Export your week 5 video with both and compare the sizes.

Done when: you can export either one in two clicks.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why two presets?
- What bitrate for a 1080p25 upload?
- Why keep the frame rate?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- YouTube Help, recommended upload encoding settings
- MDN Web Docs, Web video codec guide
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 187, Rendering Media (mirrored copy)

#### Lab for this day

#### Flashcards

- A preset is… → saved export settings.
- File size from bitrate? → Bitrate × seconds ÷ 8, in MB.
- 1080p25 upload figure? → About 8 Mbps.

### Giorno 47: Comparing two exports

#### Where you are

Is the small file good enough? Today you answer by looking properly instead of guessing.

#### 1. Theory, and why

**Size against quality**

> “Quality generally improves with higher bit rates” (MDN Web Docs, Web video codec guide)

> “Thus, it's always a tradeoff of size versus quality.” (MDN Web Docs, Web video codec guide)

In plain words: Bitrate is how much data each second may use. More data, fewer approximations. After a certain point you no longer see the difference, and only the size keeps growing.

**Some pictures are harder**

> “the more motion there is in a video, the larger the output file will typically be.” (MDN Web Docs, Web video codec guide)

> “The more variability—such as noise—there is in the image, the more complex the compression process” (MDN Web Docs, Web video codec guide)

In plain words: A still face on a plain wall compresses well. Leaves in the wind, water, grain from a dark scene do not. Judge the hardest moment of your video, not the easiest.

**Where to look**

> Summary: Lossy compression produces artifacts and other forms of degradation, depending on the codec and on how much compression is applied. (MDN Web Docs, Web video codec guide)

In plain words: Look at smooth gradients (sky, walls), dark areas, fine texture and fast movement. Look at 100%, one pixel of the file on one pixel of the screen, and pause on the same frame in both files.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Set the video bitrate | Render Settings, Video, Restrict to (Automatic or a maximum in Kb/s) | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Export the same 10 seconds at about 8 Mb/s and at about 20 Mb/s.
2. Import both into a new timeline, one above the other.
3. Set the viewer to 100%.
4. Switch the upper track off and on at the same frame.

Not verified: craft habits

- Choose a test part that contains movement and a dark area.
- Compare also on the phone, where most people will watch.

#### 3. Practice

Make the two exports, compare them at 100% and take a screenshot of the same frame from each. Write which differences you see and which bitrate you would use.

Done when: you can name a concrete place in the picture where the two differ, or state that you cannot see one.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What kind of picture needs more bitrate?
- Why compare the same frame?
- When is more bitrate useless?

#### Sources for this day

- MDN Web Docs, Web video codec guide
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 187, Rendering Media (mirrored copy)

#### Lab for this day

#### Flashcards

- Higher bitrate gives… → better quality and a bigger file.
- Hard to compress… → motion and noise.
- Compare at… → 100%, same frame.

### Giorno 48: Complete one-minute video

#### Day 6 shoot brief (120 min)

| Time | What |
| --- | --- |
| 60 min | Finish the one-minute video |
| 30 min | Loudness, two exports, watch both |
| 30 min | Archive, restore, write the ten lines |

#### Where you are

Day 6 of week 8 and the end of month 2. One complete minute: edit, B-roll, clean voice, matched color, titles, subtitles, and a safe archive.

#### 1. Theory, and why

**Everything in one place**

> “the Deliver page is designed to give you flexible options for creating output” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “Archiving a project collects all your files (even if they are on different drives)” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The deliverable is not only the video. It is the video, the archive that lets you rebuild it, and a note that says how it was made.

**Order of finishing**

> “The first phase of color grading a project is to balance or normalize every shot,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> The programme loudness “shall be normalised to a Target Level of -23.0 LUFS.” (EBU Recommendation R 128, loudness normalisation (2014))

In plain words: Lock the cut, clean the sound, balance and match the color, add the texts, measure loudness, export, watch, archive. Each step assumes the earlier ones are finished.

**Watch it as a stranger**

> “Most video codecs are lossy, in that the decoded video does not precisely match the source.” (MDN Web Docs, Web video codec guide)

In plain words: The export is a new file and can have faults the timeline did not have. Watch it once on the computer and once on the phone, without stopping.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Export | Deliver page with your preset | Manufacturer |
| Archive | Project Manager, right-click, Archive | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Cut about one minute on one subject, with B-roll.
2. Clean and level the voice; measure loudness.
3. Balance and match every shot.
4. Title and subtitles.
5. Export master and send copy, watch both, archive.

Not verified: craft habits

- Leave the finished cut for a night before the last viewing.

#### 3. Practice

Deliver the send copy, the parade and loudness screenshots, the list of files in your archive, and ten lines: what you chose and why. I will grade it as agreed: edit, sound, color, text and files.

Done when: one minute that plays without faults, and an archive you have restored once.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What did you do first and why?
- Which choice are you least sure of?
- What would break if you lost the originals?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- EBU Recommendation R 128, loudness normalisation (2014)
- MDN Web Docs, Web video codec guide
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy)

#### Lab for this day

#### Flashcards

- Two files to export? → A master and a copy to send.
- What goes in the archive? → Project and media.
- Last step before sending? → Watch the exported file.

## Settimana 9

### Giorno 49: Shot list and script breakdown

Week 9 overview: genre, prerequisites, limits, drill

Genre: Two-minute story: plan and shoot (storia di due minuti: pianificare e girare)

Prerequisites (prerequisiti): Month 2 finished. One helper, one or two places, the camera, the phone as a recorder.

#### Core theory and causal logic

- A shot list and an ordered schedule make production efficient. Video Production Handbook · 4.1 · VERIFIED
- A script breakdown lists what each scene needs. Videomaker · breakdown · VERIFIED
- Continuity has five related types. Videomaker · five types · VERIFIED
- Doubling the distance cuts the sound intensity by four in free space. Abbott, Understanding Sound · 6.6 · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- A mixed light that changes between two takes cannot always be matched in an 8-bit file: shoot the shots of one scene close together in time. UNVERIFIED · query: source on matching changing daylight in 8-bit footage
- A voice recorded far away keeps the room in it. University of Leicester · audio recording · VERIFIED

#### Stress drill (esercizio di recupero)

Give your shot list to your helper and ask them to say what they will see. Fix every line they cannot picture.

#### Where you are

Month 2 ended with a one-minute video built from what you had. From this week you plan first and shoot after. The goal of the week is a two-minute story: on paper, then on the card, then in order inside Resolve.

#### 1. Theory, and why

**Why plan at all**

> “Preproduction progresses slower than real time.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

> “A production bible details many aspects of the video project.” (Video Production Handbook (LibreTexts), 4.2 The Production Bible)

In plain words: Shooting happens in real time: the light moves and your helper gets tired. Deciding on paper costs minutes and can be changed with a pencil. Deciding while the camera is set up costs the whole set up. A production bible is the folder where those decisions live; yours will be a few pages.

**The script breakdown**

> “The script breakdown, daunting as it may seem, is an integral part to keeping all of your ducks in a row.” (Videomaker, How to break down a script for production)

> “The organization a script breakdown brings will assist in your scheduling and budgeting.” (Videomaker, How to break down a script for production)

In plain words: Read your story scene by scene and write what each scene needs: who is in it, which objects they touch, what they wear, where it happens, which sounds matter. It turns a story into a shopping list, and it shows which scenes share a place or an object.

**The shot list**

> “A list of needed shots and ordered shot schedule creates production efficiency.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: One row for each shot: scene, shot number, shot size (wide, medium, close), angle, what happens, what is heard. On set you never have to wonder what comes next, and you see at once what is still missing.

**Number it the way Resolve can read it**

> “At the very least, it would be valuable for you to use the Metadata Editor that’s available in either the Media page or the Edit page to add information to each clip such as a Description, Shot and Scene designations, Take information, and possibly some useful keywords” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy))

In plain words: Resolve has fields called Scene, Shot and Take. If your list already uses those three words, typing them in later is copying, and finding any shot takes seconds.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Name scene, shot and take of a clip | Metadata Editor, Shot & Scene group | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Write the story in eight to twelve lines.
2. Divide it into scenes and number them.
3. For each scene list cast, props, wardrobe, location and sound.
4. Write the shot rows and number them inside each scene.

Not verified: craft habits

- Keep the story to two people and one or two places.
- Give every shot a number you can say aloud before recording it.

#### 3. Practice

Write a two-minute story with a beginning, a change and an end. Make the breakdown table and a shot list of 12 to 20 shots. Send me both in chat.

Done when: every shot belongs to a scene and you can say why the story needs it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What goes into a breakdown?
- Why number the shots?
- What does the shot list save on set?

#### Sources for this day

- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot
- Video Production Handbook (LibreTexts), 4.2 The Production Bible
- Videomaker, How to break down a script for production
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy)

#### Lab for this day

#### Flashcards

- Breakdown → a list, scene by scene, of what each scene needs.
- Shot list → one row for each shot to record.
- Resolve fields for a shot number → Scene, Shot and Take.

### Giorno 50: Continuity on set

#### Where you are

You know the 180 degree rule from week 4. Today you widen it: continuity is everything that must stay the same when a scene is recorded in pieces.

#### 1. Theory, and why

**Five kinds of continuity**

> “Information is only the first of five related types of continuity.” (Videomaker, Edit Suite: five types of continuity)

In plain words: The article names five: information, action, look, movement and convention. Each one is a promise to the viewer that the pieces belong to one moment.

**Action and look**

> “Like the physical features, the activities in a scene should match from shot to shot.” (Videomaker, Edit Suite: five types of continuity)

> “Even when not moving, subjects should maintain a continuity of look.” (Videomaker, Edit Suite: five types of continuity)

In plain words: If the cup is in her right hand and half full in the wide shot, it is in her right hand and half full in the close-up. Hair, collar, glasses and sleeves too. You record the close-up minutes later, and you will not remember: write it down or photograph it.

**Screen direction**

> “Start John and Marsha moving and screen direction continuity gets trickier.” (Videomaker, Edit Suite: five types of continuity)

> “But if you move the camera across the magic line, the subject will instantly switch direction on the screen,” (Videomaker, Edit Suite: five types of continuity)

> “If this spatial relationship is broken, it may confuse an audience.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: Draw a line along the direction of the action and keep the camera on one side of it. Then a person walking to the right keeps walking to the right in every shot.

**Why it matters**

> “Because every mistake reminds your audience that what they’re seeing isn’t real.” (Videomaker, Edit Suite: five types of continuity)

In plain words: A viewer may not say what was wrong. They stop believing the scene for a moment, and the story has to win them back.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Before the first take, photograph the frame and the table.
2. Write which hand, which side, and where each object is.
3. Draw the line of action on a sheet, with the camera positions.
4. Check the photo before every new angle.

Not verified: craft habits

- Do the action at the same word of the line in every angle.
- When someone leaves the frame on one side, let them enter the next shot from the opposite side.

#### 3. Practice

Film the same short action three times: pick up a cup, drink, put it down. Wide, medium, close. Cut the three together and write every mismatch you find.

Done when: the three angles cut together with no visible jump in hand, cup or direction.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which five kinds of continuity are named?
- What happens when the camera crosses the line?
- How do you remember a position between two setups?

#### Sources for this day

- Videomaker, Edit Suite: five types of continuity
- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot

#### Lab for this day

#### Flashcards

- Action continuity → the activity matches from shot to shot.
- Crossing the line → the screen direction flips.
- Cheapest continuity tool → a photo taken before the take.

### Giorno 51: Recording good audio

#### Where you are

A viewer forgives a soft picture sooner than a voice they cannot follow. That is my experience, not a quoted rule. Today you learn what decides the quality of a location recording, before any tool in Fairlight.

#### 1. Theory, and why

**Go there first**

> “When recording audio in the field, it is best to visit the location before the day of the shoot.” (Video Production Handbook (LibreTexts), 10.5 Location Audio)

> “This is known as the site survey and it allows an accurate assessment of any issues which may come up.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: Stand in the place at the same hour as the shoot, close your eyes for a minute and write every noise: fridge, road, clock, neighbours. Some you can switch off; others decide the hour you shoot.

**Distance is the strongest control**

> “Each time distance is doubled, intensity is cut by a factor of four.” (Abbott, Understanding Sound, 6.6 Intensity and Distance (LibreTexts))

> “Too close to the mouth and there may be distortion, too far away and the recording will be too quiet.” (University of Leicester, oral history guide: audio recording)

In plain words: Moving the microphone from 20 cm to 40 cm takes about 6 dB from the voice, and the room noise does not move. Week 7 showed that noise reduction damages the voice: a close microphone avoids needing it. Indoors the walls reflect sound, so the real figure is smaller than the free space one.

**Room tone**

> “It is best practice to record room tone in every location.” (Video Production Handbook (LibreTexts), 10.5 Location Audio)

In plain words: Thirty seconds of the room with nobody speaking. You lay it under cuts so that the background does not drop to nothing, and noise reduction can learn from it.

**Listen before you trust it**

> “Once they have done this, stop the recording and listen back to it.” (University of Leicester, oral history guide: audio recording)

> “Do a test recording and listen to it before actually recording your interview.” (University of North Carolina Libraries, recording an interview)

> “When recording, everyone around the set should have their phones on airplane mode or turned off.” (Video Production Handbook (LibreTexts), 10.5 Location Audio)

In plain words: A meter moving does not mean the sound is good. Record ten seconds, play them back with headphones, then start. Phones near the recorder can add noise that no tool removes well.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Visit the place and list the noises.
2. Place the phone recorder close to the mouth, just outside the frame.
3. Record ten seconds, play them back on headphones.
4. Clap once in frame at the start of each take.
5. Record thirty seconds of room tone.

Not verified: craft habits

- Switch off what can be switched off, and write it down so you switch it back on.
- One person keeps an ear on the headphones while you operate.

Looked for, not verified

- How much your own low cost microphone picks up from the sides and back: not measured.

#### 3. Practice

Record the same sentence with the microphone at 20, 40, 80 and 160 cm, without touching the level. Import the four files and compare the meters. Note the difference at each doubling.

Done when: you can say how many dB you lose at each doubling in your room and where you will put the microphone.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why does distance matter more than any plug-in?
- What is room tone for?
- Why record a test first?

#### Sources for this day

- Video Production Handbook (LibreTexts), 10.5 Location Audio
- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot
- Abbott, Understanding Sound, 6.6 Intensity and Distance (LibreTexts)
- University of Leicester, oral history guide: audio recording
- University of North Carolina Libraries, recording an interview

#### Lab for this day

#### Flashcards

- Doubling the distance → about 6 dB less voice in free space.
- Room tone → the sound of the place with nobody speaking.
- Before recording for real → record a test and listen to it.

### Giorno 52: Shooting plan

#### Where you are

You have a shot list in story order. Today you turn it into the order in which you will actually shoot.

#### 1. Theory, and why

**Shoot out of story order**

> “Features are not generally shot in story order because in many films, shooting in script order would be overly cumbersome.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: If scenes 1 and 4 happen at the same table, you shoot both while the camera and light are there. The order on screen is made later, on the timeline.

**Group by setup**

> “A list of needed shots and ordered shot schedule creates production efficiency.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: A setup is one position of camera and light. Changing it costs much more time than recording another take. Put together all the shots that use the same setup.

**The call sheet**

> “Call Sheets are organized instructions sent to each crew and cast member about the nature of the next day's shoot.” (Video Production Handbook (LibreTexts), 4.2 The Production Bible)

In plain words: For you and one other person it is a single page: time and place, what to wear, which shots in which order, what to bring. Sending it the day before avoids the message at the door: “which shirt?”.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Mark each shot with its place and its setup.
2. Sort the list by place, then by setup.
3. Estimate the time with the tool below.
4. Write the call sheet.
5. Charge batteries, free the card only after its files are copied.

Not verified: craft habits

- Within a setup, record the wide shot first: it fixes positions for the closer ones.
- Write the real time each setup took: your next estimate will be better.

#### 3. Practice

Make the shooting plan and the call sheet for your story. Send both with the estimate.

Done when: the plan fits the time you have, with a margin.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why not shoot in story order?
- What is a setup?
- What is on a call sheet?

#### Sources for this day

- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot
- Video Production Handbook (LibreTexts), 4.2 The Production Bible

#### Lab for this day

#### Flashcards

- Setup → one position of camera and light.
- Shooting order → grouped by place and setup.
- Call sheet → the instructions for the next shooting day.

### Giorno 53: Cataloging the footage

#### Where you are

Cataloging is what you do between shooting and editing. You met metadata and Smart Bins in week 3; today you apply them to a shoot with scenes and takes.

#### 1. Theory, and why

**Log it while you remember**

> “once you’ve added clips to the Media Pool, it would behoove you to consider taking the time to review and add metadata to your clips.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy))

In plain words: On the day of the shoot you know which take was good and why. A week later you have to watch everything again. Ten minutes of notes now save an hour of searching later.

**Bins are folders that you fill**

> “You can easily organize clips into different bins in the Media Pool.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

> “To add a bin to the Media Pool: Right-click in the Bin list and choose Add Bin.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

In plain words: One bin for each scene, one for sound, one for timelines. A clip sits in one bin, where you put it.

**Smart Bins search for you**

> “Smart Bins are always dynamically up to date and include whatever new media is added to the Media Pool.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

> “the more time you take entering extra metadata in the Metadata Editor to prepare your project for editing and grading, the more powerful Smart Bins can be” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

In plain words: A Smart Bin is a saved search, not a folder. “Scene 2” or “keyword good” fills itself, and one clip can appear in several Smart Bins at once.

**Many clips at once**

> “Select multiple clips in the Media Pool by Shift-clicking, Command-clicking, or dragging a bounding box around them.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy))

> “When you’re done, click the Save button at the bottom of the Metadata Editor.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy))

In plain words: All the takes of one shot share scene and shot number: select them together and type it once. The manual names Mac keys; on Windows the Command key is normally Ctrl (my note, not from the manual).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a bin | Right-click in the Bin list, Add Bin | Manufacturer, v18 |
| Edit metadata of several clips | Select them, edit in the Metadata Editor, Save | Manufacturer, v18 |
| Make a Smart Bin | Right-click the Smart Bin area, Create Smart Bin | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Copy the card to the project folder and to a second disk.
2. Import and make one bin per scene.
3. Fill Scene, Shot and Take.
4. Add the keyword “good” to the takes you like.
5. Make one Smart Bin per scene and one for “good”.

Not verified: craft habits

- Rename nothing on the disk after importing.
- Write one line in Description for takes with a problem.

#### 3. Practice

Record ten short test clips pretending they are three scenes. Catalog them completely and make the Smart Bins.

Done when: you can find any shot by its number in the list in a few seconds.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between a bin and a Smart Bin?
- Which three fields number a shot?
- Why log on the same day?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy)

#### Lab for this day

#### Flashcards

- Bin → a folder you fill by hand.
- Smart Bin → a saved search on metadata.
- After editing several clips → press Save in the Metadata Editor.

### Giorno 54: Breakdown and catalog of your story

#### Day 6 work plan (120 min)

| Time | What |
| --- | --- |
| 30 min | Set up the first group of shots, test sound |
| 70 min | Record in the planned order, with room tone |
| 20 min | Copy the card twice, import and catalog |

#### Where you are

Day 6 of week 9. You shoot your two-minute story following your own plan, and you bring it into Resolve cataloged. The edit starts next week.

#### 1. Theory, and why

**Shoot what the list says**

> “A list of needed shots and ordered shot schedule creates production efficiency.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

> “Information is only the first of five related types of continuity.” (Videomaker, Edit Suite: five types of continuity)

In plain words: Tick each shot when you have a good take of it. If you invent a new shot on the day, add a row, so that the list still describes what is on the card.

**Catalog what you shot**

> “Keep in mind that the more metadata you associate with each clip, the more methods you have at your disposal for creating custom Smart Bins” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy))

In plain words: The deliverable of today is not a film. It is material that someone else could edit: numbered, labelled, with the sound and the room tone beside it.

**Before you free the card**

> “An archive is a self-contained project that includes all its media.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Copy the card to two places, check that the files open, and only then format it. From week 8 you know how to archive the project once it exists.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Archive with media | Project Manager, right-click the project, Archive | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Shoot following the plan, with room tone in each place.
2. Copy the card to two places.
3. Import, bins, metadata, Smart Bins.
4. Tick the shot list and write what is missing.

Not verified: craft habits

- Watch a few seconds of each setup on the camera before moving it.

#### 3. Practice

Deliver the breakdown, the shot list with its ticks, the call sheet, a screenshot of the Media Pool with bins and Smart Bins, and five lines on what changed from the plan. I will grade it as agreed: planning, coverage, continuity, sound and order.

Done when: every row of the list has a clip or a reason why it does not.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which shot did you miss and why?
- Which noise did you not predict?
- What would you plan differently?

#### Sources for this day

- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot
- Videomaker, Edit Suite: five types of continuity
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy)
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Lab for this day

#### Flashcards

- Deliverable of week 9 → material that someone else could edit.
- Format the card when… → two copies exist and open.
- A shot invented on the day → gets its own row in the list.

## Settimana 10

### Giorno 55: Multicam clips

Week 10 overview: genre, prerequisites, limits, drill

Genre: First assembly of the story (primo montaggio della storia)

Prerequisites (prerequisiti): Week 9 finished: material cataloged. Camera and phone for the two-angle scene.

#### Core theory and causal logic

- A multicam clip stacks angles so that you can switch between them. BM Reference Manual 18, ch. 41 · Multicam editing · VERIFIED
- Angles can be aligned by sound, timecode or In and Out points. BM Reference Manual 18, ch. 41 · Angle Sync · VERIFIED
- Dynamic Trim uses J K L to trim during playback. BM Reference Manual 18, ch. 43 · Dynamic trimming · VERIFIED
- A Take Selector holds several takes in one place of the timeline. BM Reference Manual 18, ch. 42 · Take Selectors · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Two different cameras will not match perfectly: grade each angle and accept a small difference. UNVERIFIED · query: source on matching phone and mirrorless footage
- Creating multicam clips does not need Studio. BM Studio features 18.5 · feature list · VERIFIED

#### Stress drill (esercizio di recupero)

Cut one scene live, delete everything, and cut it again an hour later. Compare the two versions.

#### Where you are

In week 9 you planned and shot your story. Some of it you can shoot with two cameras at once: the a6100 and your phone. Today you learn how Resolve turns those separate files into one clip.

#### 1. Theory, and why

**What multicam means**

> “If you’re working on a program where a performance, interview, or event was recorded using multiple simultaneous cameras, DaVinci Resolve has multi-camera editing tools; multicam editing for short.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “First, you have to create multicam clips from the individual camera angles (called “ISOs,” or isolated cameras).” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “Second, you need to put the multicam clips you’ve created into a timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> Summary: The list of differences with the Studio edition shows “Creating multicam clips: Yes” for the desktop version without Studio. (Blackmagic Design, DaVinci Resolve 18.5, Studio and iPad Features (mirrored copy))

In plain words: Two cameras record the same minute from two places. A multicam clip stacks them so that they play together, and you choose which one is seen at each moment. The files stay separate on disk; only the way you edit them changes.

**Three ways to line up the angles**

> “If each camera had a microphone with which to simultaneously record the location audio, you can choose Sound to use the shape of each audio waveform to align all of the angles.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “If matching timecode was jam synced to each camera recording an angle, you can choose Timecode for a fast sync that’s as accurate as the timecode is.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “If you’re manually syncing all of the angles, you can use In or Out points that you set within each clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: You met waveform matching on day 27 for one camera and one recorder. Here the same idea lines up pictures. Sound is the one for you: both devices hear the same clap. Timecode needs cameras that were set to the same clock. In and Out points are the manual way: mark the clap in each clip.

**Check it before you cut**

> “right-clicking it in the Media Pool and choosing “Open in Timeline.”” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: Opened this way, the angles appear one above the other. Zoom on the clap: the peaks should sit on the same frame. A sync error found now takes seconds to fix; found after thirty cuts it shows in every one.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Make a multicam clip | Select the clips, right-click, Create Multicam Clip Using Selected Clips | Manufacturer, v18 |
| See and adjust the angles | Right-click the multicam clip, Open in Timeline | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Record the same action with both devices, both microphones on.
2. Clap once where both can see and hear it.
3. Import both files into the bin of that scene.
4. Select them, create the multicam clip, choose Sound as Angle Sync.
5. Open it in a timeline and check the clap.

Not verified: craft habits

- Start both devices before the clap and stop neither between takes of one shot.
- Name the multicam clip with scene and shot number.

#### 3. Practice

Make one multicam clip from two recordings of 20 seconds. Then make a second one setting an In point on the clap in each clip, and compare.

Done when: the clap is on the same frame in both angles.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What are the three steps of multicam editing?
- Which three sync methods did you meet?
- Why check before cutting?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18.5, Studio and iPad Features (mirrored copy)

#### Lab for this day

#### Flashcards

- Multicam clip → several angles of one moment, edited as one clip.
- Sound sync → aligns angles by the shape of the waveforms.
- Before cutting → open the clip and check the clap.

### Giorno 56: Switching angles in the timeline

#### Where you are

Yesterday you built the multicam clip. Today you switch between its angles while it plays, the way a live director does.

#### 1. Theory, and why

**The Multicam viewer**

> “Choose Multicam from the Source Viewer mode drop-down.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “Click any angle in the Multicam Viewer to insert a cut in the Timeline and switch to that angle.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “As you play, the entire mix in the Timeline will play along with what you’re switching, so you can work in context.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: Put the multicam clip on a timeline, switch the Source Viewer to Multicam, press play and click the angle you want to see. Each click writes a cut. You are editing in real time, listening to the scene.

**Cut, or only switch**

> “Option-click any angle to switch the angle used by the current clip without adding a cut.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “Pressing the 1 through 9 number keys performs a cut-and-switch operation” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: A click adds a cut; an Option-click changes your mind about the segment you are in. The number keys do the same from the keyboard, so the eyes can stay on the faces. The manual names Mac keys: on Windows Option is normally Alt (my note).

**Afterwards it is an ordinary edit**

> “When it comes to editing and trimming, there’s no functional difference between multicam clips and any other kind of clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “Right-click any clip and choose a new angle from the “Switch Multicam Clip Angle” submenu.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

> “Right-click any clip and choose Flatten Multicam Clip from the contextual menu.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: The first pass in real time is a draft. Then you move each cut with the tools of week 4: most of them land a few frames late, because you clicked after seeing the reason. Flatten only when you are sure you no longer need the other angle.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Switch while playing | Source Viewer in Multicam mode, click an angle or press 1 to 9 | Manufacturer, v18 |
| Change angle of one segment | Right-click the clip, Switch Multicam Clip Angle | Manufacturer, v18 |
| Turn it into a single clip | Right-click, Flatten Multicam Clip | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Edit the multicam clip into a new timeline.
2. Choose Multicam in the Source Viewer.
3. Play once only watching, without clicking.
4. Play again and switch.
5. Go back to Source mode and fine trim the cuts.

Not verified: craft habits

- Switch for a reason you can name: a new speaker, a gesture, a reaction.
- If you have no reason, stay on the angle.

#### 3. Practice

Cut one 40 second two-camera scene twice: once switching at every sentence, once only when something changes. Watch both and write which you would keep and why.

Done when: every cut has a reason and none of them jumps.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between click and Option-click?
- Why watch once without clicking?
- Why trim after the live pass?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy)

#### Lab for this day

#### Flashcards

- Click on an angle → adds a cut and switches.
- Option-click → switches without adding a cut.
- After the live pass → trim like any other clips.

### Giorno 57: Dynamic Trim

#### Where you are

You know Ripple and Roll (day 20), Slip and Slide (day 21) and J K L (day 8). Dynamic Trim joins them: you trim while the picture plays.

#### 1. Theory, and why

**Trim while you feel the rhythm**

> “One of DaVinci Resolve’s most interactive trimming features is the ability to dynamically resize, ripple, roll, slip, slide, or move selected edit points and clips using the JKL transport control keyboard shortcuts.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

> “Trimming while viewing the selected clip or edit point playing back has the advantage of letting you get emotionally involved in what you’re watching” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

In plain words: With the mouse you move an edit on a still frame and then play to judge it. Here you hear and see the scene while the edit moves, and you stop where it feels right.

**The mode and its keys**

> “If you want to do more detailed work, you can press the W key to enable Dynamic mode (or choose Trim > Dynamic Trim Mode)” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

> “J+K or K+L to trim in slow motion, with slow motion audio playback” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

> “Pressing K while tapping J or L to trim a frame at a time” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

In plain words: W turns the mode on, and the playhead turns yellow. Now J and L do not play: they trim the selected edit. K held with J or L gives slow motion; K held and a tap moves one frame. Press W again to leave.

**What it does depends on what you select**

> “using the S key to toggle between slipping and sliding” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

> “pressing Command-J or Command-L to trim back or trim forward” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy))

In plain words: Selection or Trim mode and the thing you selected decide the operation, exactly as with the mouse: one side of an edit ripples, the middle rolls, a whole clip slips or slides and S changes between the two. Command with J or L is the quick version, without entering the mode, at normal speed or faster. On Windows Command is normally Ctrl (my note).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Turn Dynamic Trim on or off | W, or Trim menu, Dynamic Trim Mode | Manufacturer, v18 |
| Trim one frame | Hold K, tap J or L | Manufacturer, v18 |
| Swap slip and slide | S | Manufacturer, v18 |
| Quick trim without the mode | Command-J or Command-L | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Put the playhead near a cut and press T for Trim mode.
2. Click one side of the edit, or the middle.
3. Press W.
4. Trim with J and L, finer with K held.
5. Press W to leave, then play around the cut with the / key.

Not verified: craft habits

- Trim the multicam cuts of yesterday this way: it is where late clicks are fixed.
- Stop, leave the mode, watch from a few seconds before.

#### 3. Practice

Take five cuts of your scene. Correct two with the mouse and three with Dynamic Trim. Write which felt more precise.

Done when: you can move a cut by exactly one frame in both directions without touching the mouse.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does W do?
- How do you trim one frame?
- What decides whether you ripple or roll?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 43, Trimming (mirrored copy)

#### Lab for this day

#### Flashcards

- W → turns Dynamic Trim on and off.
- K held and tap J or L → one frame.
- S in Dynamic Trim → swaps slip and slide.

### Giorno 58: Take selection

#### Where you are

Week 9 asked you to record more than one take and to mark the good ones. Today you keep the alternatives inside the timeline until you can decide in context.

#### 1. Theory, and why

**What a Take Selector is**

> “Take Selectors in DaVinci Resolve provide a way for you to manage multiple takes or versions of a particular clip in the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “They’re ideal for storing multiple useful takes for scenes where you or the client can’t quite decide which one is the best” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: One place on the timeline holds several takes; one of them plays. It is different from a multicam clip: angles are the same moment seen from several places, takes are several attempts of the same action.

**Create, fill and choose**

> “Right-click any clip that’s not a title or generator, and choose Take Selector from the contextual menu.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “Drag any clip from the Media Pool into the Take Selector, and it appears “stacked” on top of the original clip in the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “With this turned on, selecting a take that’s longer or shorter than the current take will ripple the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: Click a take to choose it, then close with the X. The Ripple Take button matters when the takes have different lengths: with it off, a longer take covers what comes next and a shorter one leaves a gap.

**Decide and clean up**

> “right-click that clip in the Timeline and choose Finalize Take from the contextual menu.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “for Take Selectors, the composite or grade is applied to the Take Selector itself” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: Judge the takes inside the edit, not one after another on their own. Once you have chosen, Finalize Take leaves an ordinary clip. Note the difference with multicam: there each angle can have its own grade, here the takes share one.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Open a Take Selector | Right-click the clip in the Timeline, Take Selector | Manufacturer, v18 |
| Add a take | Drag it from the Media Pool into the Take Selector | Manufacturer, v18 |
| Keep only the chosen take | Right-click the clip, Finalize Take | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Edit the take you think is best.
2. Open the Take Selector on it and add the other takes.
3. Turn on Ripple Take.
4. Try each one, playing from two shots before.
5. Finalize when sure.

Not verified: craft habits

- Listen with eyes closed once: a take that sounds true often is the right one.
- Choose for the scene, not for the take you found hardest to record.

#### 3. Practice

Record three takes of one line, each with a different intention. Put them in a Take Selector inside a scene and choose. Write two lines on why.

Done when: you chose by watching the takes in context and finalized the clip.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Takes or angles: what is the difference?
- What does Ripple Take change?
- Why judge a take inside the edit?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy)

#### Lab for this day

#### Flashcards

- Take → another attempt of the same action.
- Ripple Take → the timeline follows the length of the chosen take.
- Finalize Take → leaves only the chosen clip.

### Giorno 59: Two cameras together

#### Where you are

Multicam in Resolve is only half of the work. The other half is shooting so that the two pictures can be cut together. You already know the 30 degree rule (day 22) and the line of action (day 23); today you apply them to two devices.

#### 1. Theory, and why

**Place them so that the cut works**

> Summary: If the camera moves less than 30 degrees between two shots, the edit jumps abruptly. Move it more than 30 degrees, staying on one side of the action. (Purdue University course notes, montage and continuity)

> “But if you move the camera across the magic line, the subject will instantly switch direction on the screen,” (Videomaker, Edit Suite: five types of continuity)

In plain words: Two cameras side by side give two nearly equal pictures. Put the second clearly to one side, on the same side of the line, and give it a different shot size: one wide, one close. Then every switch brings something new.

**Give both the same clock**

> “they will play back at the project frame rate by skipping or duplicating frames by default.” (Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1)

In plain words: Set the phone to 25 frames per second like the camera and the timeline. Phone recordings can have a frame rate that changes during the clip (my observation from common phones, not a quoted source): check the clip information after importing, and test the sync at the end of a long take, not only at the clap.

**The two pictures will not look alike**

> “each angle within a multicam clip has its own grade” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy))

In plain words: Two sensors, two lenses and two ideas of colour. Reduce the difference on set: same white balance setting in kelvin, exposure locked on both, no automatic filters on the phone. What remains you correct angle by angle, with the matching of day 36.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Camera on the tripod for the wide shot, phone for the close one.
2. Lock frame rate, white balance, exposure and focus on both.
3. Check that neither sees the other.
4. Clap, record the whole scene without stopping.
5. Clap again at the end of a long take.

Not verified: craft habits

- Put the better camera on the shot that stays longer on screen.
- The second person checks the phone while you check the camera.

Looked for, not verified

- Whether your phone can lock frame rate, white balance and exposure: check in its camera app. Some need a different app.

#### 3. Practice

Film a one minute scene with both devices, positioned as above. Make the multicam clip and check the sync at the start and at the end.

Done when: the two angles are clearly different, on the same side of the line, and still in sync after one minute.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why one wide and one close?
- Why 25 on the phone too?
- Why clap a second time?

#### Sources for this day

- Purdue University course notes, montage and continuity
- Videomaker, Edit Suite: five types of continuity
- Frame.io blog (2019), Mixing frame rates in DaVinci Resolve, part 1
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 41, Multicam Editing (mirrored copy)

#### Lab for this day

#### Flashcards

- Second camera → a clearly different angle and size.
- Frame rate of both → the one of the timeline.
- Check of sync → at the start and at the end.

### Giorno 60: First assembly

#### Day 6 work plan (120 min)

| Time | What |
| --- | --- |
| 40 min | Shoot the two-angle scene, or take it from week 9 |
| 60 min | Multicam, takes and assembly |
| 20 min | Watch once, five notes, export |

#### Where you are

Day 6 of week 10. Your story is cataloged, you can use two angles and hold alternative takes. Now you put the whole story on a timeline for the first time.

#### 1. Theory, and why

**What a first assembly is**

> Continuity editing: “A system of cutting to maintain continuous and clear narrative action.” (Yale Film Analysis guide, editing)

> “Features are not generally shot in story order because in many films, shooting in script order would be overly cumbersome.” (Video Production Handbook (LibreTexts), 4.1 Planning to Shoot)

In plain words: All the scenes, in story order, with the best take of each shot. It is long and rough, and that is correct: its job is to show whether the story can be understood. Rhythm, sound and colour come later.

**Let the catalog do the searching**

> “Smart Bins are always dynamically up to date and include whatever new media is added to the Media Pool.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

In plain words: Open the Smart Bin of scene 1, follow the shot list row by row, then scene 2. Where you doubt between two takes, use a Take Selector and go on: do not stop the assembly to decide.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. New timeline, 25 fps, named assembly_v1.
2. Scene by scene, shot by shot, in the order of the list.
3. Multicam scene: one live pass, no fine trimming.
4. Doubtful takes in a Take Selector.
5. Watch from start to end without stopping and take notes.

Not verified: craft habits

- No music and no colour yet: they hide the problems of the story.
- Write every problem with its timecode, or add a marker (day 17).

#### 3. Practice

Deliver an export of the assembly, a screenshot of the timeline and five notes: what is unclear, what is too long, what is missing. I will grade it as agreed: order, coverage, continuity and the honesty of your notes.

Done when: someone who has not read your script can tell you the story after watching.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is an assembly for?
- What did you leave undecided?
- Which shot do you need to record again?

#### Sources for this day

- Yale Film Analysis guide, editing
- Video Production Handbook (LibreTexts), 4.1 Planning to Shoot
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy)

#### Lab for this day

#### Flashcards

- Assembly → all the scenes in order, rough and long.
- Its job → to show whether the story is understandable.
- Doubt between takes → Take Selector, and go on.

## Settimana 11

### Giorno 61: Insert, overwrite, append and place on top

Week 11 overview: genre, prerequisites, limits, drill

Genre: Every way to put a clip on the timeline (tutti i modi di montare una clip in timeline)

Prerequisites (prerequisiti): A first assembly of the story (week 10) and your list of notes.

#### Core theory and causal logic

- An insert ripples the timeline, an overwrite does not. BM Reference Manual 18, ch. 39 · Insert and overwrite · VERIFIED
- Three In and Out points are enough: the fourth is computed. BM Reference Manual 18, ch. 39 · Three-point editing · VERIFIED
- Auto Select and Lock decide which tracks a command changes. BM Reference Manual 18, ch. 36 · Auto Select, locks · VERIFIED
- A project links to files: moved files are relinked, not imported again. BM Reference Manual 18, ch. 18 · Relinking media · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Changing the speed with Fit to Fill adds no new pictures: the file has the frames it has. UNVERIFIED · query: source on retiming limits of 25 fps 8-bit footage
- Scene cut detection on the timeline is a Studio function: use the Media page version. BM Reference Manual 18, ch. 23 · Scene detection · VERIFIED

#### Stress drill (esercizio di recupero)

Hide the toolbar buttons from yourself: do ten edits using only the keyboard, naming each one aloud before you press.

#### Where you are

On day 2 you learned three ways to add a clip, and you have used them since. This week completes the picture: every way Resolve has to put a clip on a timeline, and what each one moves. Today: where a clip goes, and four ways to send it there.

#### 1. Theory, and why

**Two questions before every edit: which track, which frame**

> “The orange destination controls, found in the Timeline header area, let you specify which video and audio tracks you want incoming source clips to be edited to when you use editing methods other than drag and drop.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “Move the playhead to the frame of the Timeline where you want to insert a clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: The orange control at the left of a track says which track receives the clip. The playhead, or an In point on the timeline, says which frame. A clip that lands in the wrong place has almost always a wrong answer to one of the two. Dragging with the mouse is the exception: there the track is the one you drop on.

**What insert does to the other tracks**

> “Overwrite edits do not ripple the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “An insert edit splits whatever media is already in the Timeline at the position of the playhead, and pushes that media to the right to make room for the incoming clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “clips in any tracks of the Timeline that overlap to the left of the insert edit point aren’t rippled, and remain in place.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: You know insert and overwrite from day 2. The new part is the last sentence. A music track that started before your edit point does not move, while the shots after the point do. So after an insert, a cut that fell on a beat no longer does. Overwrite keeps every beat in place, because nothing moves.

**Append and Place on Top ignore something on purpose**

> “Append to end always puts the edited clip at the very end of the current Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “Place on top edits automatically superimpose clips onto the first empty track above (for video clips) or below (for audio clips) any other clips in the Timeline that either intersect the playhead or fall in between the currently set Timeline In and Out points, regardless of the current track specified by the destination controls.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: Append ignores the playhead: useful to string takes one after another. Place on Top ignores the destination control: it finds the first free track above, so it can never destroy what is below. It suits B-roll, titles and trials you may want to remove.

**Shuffle insert: change the order, not the clips**

> “A Shuffle Insert edit (sometimes referred to as a Swap Insert edit) lets you quickly rearrange one or more selected clips in the Timeline simply by Command-Shift dragging them to the left or right.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 38, Modifying Clips in the Timeline (mirrored copy))

> “Turn snapping on.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 38, Modifying Clips in the Timeline (mirrored copy))

In plain words: Hold the two keys and drag a clip past its neighbour: they change places, with no gap and nothing overwritten. It is the fast way to try another order. With snapping off the dragged clip can instead land in the middle of another one and split it. On Windows Command is normally Ctrl (my note).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Choose the destination track | Click the orange destination control, or drag it to another track | Manufacturer, v18 |
| Add after the last clip | Edit, Append to End of Timeline, Shift F12 | Manufacturer, v18 |
| Add on the free track above | Edit, Place on Top, F12 | Manufacturer, v18 |
| Swap the order of clips | Command (Ctrl) Shift drag in the Timeline | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Make a timeline with three shots and music on A2.
2. Put the playhead in the middle of the second shot.
3. Do an Insert, look at the music, undo.
4. Do the same with Overwrite, then Place on Top.
5. Swap the first and third shots with Command (Ctrl) Shift drag.

Not verified: craft habits

- Look at the orange controls before pressing an edit key.
- After an insert, check the music and the effects that did not move.

#### 3. Practice

With the same source clip and the same playhead position, make four copies of a short timeline and use a different edit on each: insert, overwrite, append, place on top. Note the length of the timeline each time.

Done when: you can say before pressing the key whether the timeline will get longer and what will move.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which two things decide where a clip goes?
- Why can an insert spoil the sync with music?
- Which of the four edits cannot overwrite anything?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 38, Modifying Clips in the Timeline (mirrored copy)

#### Lab for this day

#### Flashcards

- Insert moves the clips… → to the right of the edit point; a track that overlaps to the left stays.
- Place on Top goes… → on the first empty track above, whatever the destination control says.
- Shuffle insert → Command (Ctrl) Shift drag: clips change places.

### Giorno 62: Replace, fit to fill, three and four point editing

#### Where you are

Yesterday you placed clips at the playhead. Today you decide the two ends as well: with three points Resolve computes the fourth. Then two edits that match moments or fill a hole.

#### 1. Theory, and why

**Three points are enough**

> “The idea is that you need only set any combination of three In and Out points in the source clip and Timeline to edit a clip into your program at a specific time, and DaVinci Resolve automatically figures out the fourth edit point that’s necessary to execute the edit.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “If there are no In or Out points in the Timeline: The playhead will be used as the acting Timeline In point.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: Example at 25 frames per second. On the timeline you mark In and Out around a hole of 3 s. In the source you mark only the In, where the action starts. That is three points: Resolve takes exactly 3 s from your In. You never count the length yourself.

**Counting from the end: backtiming**

> “If you set a Timeline Out point but no Timeline In point: The incoming source clip will be backtimed so the Out point of the source clip is aligned with the Timeline Out point.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: Use it when the important moment is at the end: a door that must close exactly where the next line begins. Mark the closing frame as Out in the source and the line’s start as Out on the timeline. The clip is laid backwards from there.

**Replace: two frames that must meet**

> “Replace edits are a unique three-point edit type that aligns the frame at the Source Viewer playhead with the frame at the Timeline playhead when the edit is executed.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “Replace edits do not ripple the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: Here no In or Out is needed. Put the timeline playhead on the moment (the cup touches the table), the source playhead on the same moment of another take, press F11. The new take arrives with the old length and the action stays in sync.

**Four points: Fit to Fill and Ripple Overwrite**

> “unless you perform a Fit to Fill or ripple overwrite edit, both of which can be done as four-point edits.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

> “By setting In and Out points in the incoming source clip, and another pair of In and Out points in the Timeline, you can stretch or compress the timing of the specified range of source media to cover the entire specified range of the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: With four points the two lengths disagree. Fit to Fill keeps the timeline and changes the speed: speed = source length ÷ hole length, so 3 s into a 4 s hole plays at 75 per cent. Ripple Overwrite keeps the speed and changes the timeline length. The same chapter also calls Fit to Fill the only edit using all four points, which its own text on Ripple Overwrite contradicts: the sentence quoted above is the complete one.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Replace at the playheads | Edit, Replace, F11 | Manufacturer, v18 |
| Fill a range by changing speed | Edit, Fit to Fill, Shift F11 | Manufacturer, v18 |
| Replace and close or open the space | Edit, Ripple Overwrite, Shift F10 | Manufacturer, v18 |
| Clear the timeline In and Out | Option (Alt) X | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Mark a 3 s hole on the timeline, then only an In in the source, and overwrite.
2. Repeat with only an Out on the timeline and watch where the clip starts.
3. Line up one action with Replace.
4. Mark 3 s of source over a 4 s hole and use Fit to Fill.
5. Read the speed badge on the clip.

Not verified: craft habits

- Press Option (Alt) X before a new edit: an old In or Out on the timeline changes the result.
- After Fit to Fill, watch the movement: repeated frames show on walking and hands.

#### 3. Practice

Make one edit of each kind: three points from the start, three points backtimed, Replace, Fit to Fill, Ripple Overwrite. Write one line for each on when you would use it.

Done when: for each edit you can say which points you set and which one Resolve computed.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the fourth point?
- When do you backtime?
- What does Fit to Fill change that Ripple Overwrite does not?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy)

#### Lab for this day

#### Flashcards

- Three-point edit → set any three of the four points.
- Replace (F11) → the frames under the two playheads meet.
- Fit to Fill speed → source length divided by hole length.

### Giorno 63: Track controls: targeting, locks, linked selection, snapping

#### Where you are

Every edit of the last two days depended on track settings. Today you take control of them, so that a command touches what you want and nothing else.

#### 1. Theory, and why

**Make, name and remove tracks**

> “To add a track to the Timeline: Right-click on a Track Timeline header and choose Add Track.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “If there are clips on a track you remove, they are deleted from the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

In plain words: Give each track one job and write it in its name: V1 story, V2 B-roll, A1 voice, A2 effects, A3 music. A new video track appears above the one you clicked, a new audio track below. The Index panel has a Tracks tab with the same controls in one list.

**Auto Select: which tracks a command looks at**

> “they give you a way to specify which tracks will be affected or considered when you’re performing an operation upon multiple superimposed clips on multiple tracks of the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

> “manual selections that you make which highlight specific clips in the Timeline always override whatever the Auto Select control of a track is set to.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

> “Gaps will not be removed if one or more continuous audio clips bridge the gap.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

In plain words: Auto Select matters when you have marked a range and not clicked any clip: delete, copy, Mark Clip, the ripple of an insert and Edit, Delete Gaps all obey it. A track with Auto Select off is left alone, and therefore does not move with the others. Delete Gaps also has its own safety: it leaves a gap under a continuous sound.

**Lock and Position Lock**

> “Clips on locked tracks cannot be moved, deleted, cut, or otherwise affected by editorial operations.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

> “turning position lock on prevents clips from being moved to the left or right, and it prevents all ripple operations.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

In plain words: Lock protects a finished track completely. Position Lock is finer: clips cannot slide, but you can still slip, roll, replace and change their settings. It is made for the end of the job, when moving one frame would break the sync of everything already mixed.

**Linked selection, and how to repair a broken sync**

> “you’ll see red “out-of-sync” indicators at the left of each clip’s name bar” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

> “Slip into place: Slips the content of the selected clip, without moving the clip, so that it’s in sync with the other items that are linked to that clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

> “right-click it and choose Link from the contextual menu (or press Option-Command-L)” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy))

In plain words: Since day 19 you switch Linked Selection off to make J and L cuts (button, or Shift Command L). If picture and sound of one clip end up shifted by mistake, a red number shows by how many frames: right click it and choose Slip into place or Move into place. Link, in the clip menu, breaks or makes the pair for good.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Lift: delete and leave a gap | Delete or Backspace | Manufacturer, v18 |
| Ripple delete | Forward Delete (day 2 gave Shift Backspace, from the Beginner’s Guide) | Manufacturer, v18 |
| Close every gap | Edit, Delete Gaps | Manufacturer, v18 |
| Solo one Auto Select | Option (Alt) click its button | Manufacturer, v18 |
| Turn a clip off without removing it | Select it, D | Manufacturer, v18 |
| Unlink or link picture and sound | Right click, Link, or Option (Alt) Command (Ctrl) L | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Name your tracks.
2. Mark a range and delete it with all Auto Selects on, undo.
3. Repeat with Auto Select off on the music.
4. Lock the music and repeat.
5. Drag only the sound of one clip, read the red number, repair it.

Not verified: craft habits

- Before a ripple on a long timeline, ask which tracks must move together.
- Lock the music once the picture follows it.

#### 3. Practice

Play with the tool below until you can predict each result, then do the same on a real copy of your assembly.

Done when: you can remove a shot from the middle of the story with voice, title and music behaving as you decided.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What does Auto Select decide?
- Lock or Position Lock at the end of the edit, and why?
- What does Slip into place change?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 36, Editing Basics (mirrored copy)

#### Lab for this day

#### Flashcards

- Auto Select off → the track is ignored and does not ripple.
- Position Lock → no sliding and no ripple, trims inside the clip still work.
- Red number on a clip → picture and sound are out of sync by that amount.

### Giorno 64: Markers, match frame and the Edit Index

#### Where you are

Your timelines are getting long. Today is about finding things: a moment, the original of a shot, every clip with a problem.

#### 1. Theory, and why

**Markers with a length**

> “You can also create markers with duration to keep track of any region of a clip or timeline that you’ve defined with In and Out points.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

> “In this way, you can log several regions within a single clip for future use.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

In plain words: You met markers on day 17 as a point. A marker can also cover a stretch: mark In and Out in the source, right click the jog bar, Convert In and Out to Duration Marker. One long take can then hold several named parts, and the Media Pool search finds them by name or note.

**The list of markers, and chapters**

> “The Marker Index can be found by clicking on the Index panel, and selecting the Markers tab.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

> “Chapter points in DaVinci Resolve are set by timeline markers.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

> “All chapter markers must be assigned the same color.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

In plain words: Watch your cut and press M at every problem, without stopping. Then open the list: it is your work plan, and a double click takes you to each point. The same markers can become chapters in a QuickTime or MP4 export: one colour for chapters, other colours for your notes.

**Match Frame: from the cut back to the file**

> “use the Match Frame command to automatically load the original source media for that clip into the Source Viewer, setting Source In and Out points that match those of the Timeline clip” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

> “Press the F key, or click the Match Frame button at the bottom right of the Timeline Viewer” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

In plain words: Playhead on a shot, press F: the whole original appears in the Source Viewer on the same frame. Now you can look for a longer version, take the sound you left out, or see what else is on that take. F in the Source Viewer does the reverse and finds the frame in the timeline.

**The Edit Index**

> “Click any event in the Edit Index to move the playhead to that clip in the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

> “Click the Option menu of the Edit Index and choose Show Offline Clips Only.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy))

In plain words: It is the timeline written as a table, one line per clip. You can search it, filter it to markers or flags, or to the clips whose file is missing. To jump the other way, from a shot to its place in the bins, right click it and choose Find in Media Pool.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a marker | M (twice to type a name at once) | Manufacturer, v18 |
| Next or previous marker | Shift Down or Shift Up | Manufacturer, v18 |
| Open the original of a shot | F (Match Frame) | Manufacturer, v18 |
| Find a shot in the bins | Right click, Find in Media Pool | Manufacturer, v18 |
| See only the missing files | Edit Index option menu, Show Offline Clips Only | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Play your assembly and add a marker at every problem.
2. Open the Marker Index and fix them in order.
3. Press F on one shot and look at the rest of the take.
4. Create two duration markers on a long take.
5. Open the Edit Index and search one clip by name.

Not verified: craft habits

- Choose a meaning for each colour and keep it, for example red for problems.
- Delete a marker when the problem is solved.

#### 3. Practice

Watch your week 10 assembly once without stopping, marking at least five problems. Export a screenshot of the Marker Index: it is your list for day 66.

Done when: each marker has a name, and you can jump to any of them from the list.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What can a duration marker do that a point cannot?
- What does F give you that the timeline clip does not?
- How do you list only the offline clips?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 40, Marking and Finding Clips in the Timeline (mirrored copy)

#### Lab for this day

#### Flashcards

- F → Match Frame.
- Chapters from markers → same colour, QuickTime or MP4 only.
- Edit Index → the timeline as a searchable list.

### Giorno 65: Relinking, clip attributes and scene detection

#### Where you are

Sooner or later a red “Media Offline” appears, or a file behaves strangely. Today you learn the three repairs that do not touch your files, and how to split a single file that holds many shots.

#### 1. Theory, and why

**Why media goes offline**

> “DaVinci Resolve keeps track of the relationship between clips in your project and their corresponding source media on disk.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

> “a Relink Media icon in the Cut and Edit page’s Media Pool will highlight orange.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

In plain words: On day 1 you learned that a project links to files. If you rename a folder, move the files or unplug a drive, the link points at nothing. Your edit is intact: only the address is wrong.

**Point Resolve at the new address**

> “using file name and timecode as the primary criteria for drawing a correspondence between each clip and the corresponding media file on disk.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

> “to quickly relink selected clips in the Media Pool to the new file path of the media on disk, using the original file paths as a guide.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy))

In plain words: Relink Selected Clips: choose a folder and Resolve searches inside it by name and timecode, also in subfolders after asking. Change Source Folder: faster when the folder structure is the same and only its place changed. The Relink Media icon opens the list of missing files.

**Clip attributes: when the file is read the wrong way**

> “you can change what DaVinci Resolve considers the frame rate of the source clip to be” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 22, Modifying Clips and Clip Attributes (mirrored copy))

> “Changing a clip’s Video Frame Rate will change its duration and relative playback speed in DaVinci Resolve.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 22, Modifying Clips and Clip Attributes (mirrored copy))

In plain words: This is also a creative tool. A clip recorded at 50 frames per second plays at normal speed in your 25 fps project. Declare it 25 in Clip Attributes and all 50 frames of each second are shown over 2 seconds: smooth slow motion. The audio of the clip is not affected, so it no longer matches.

**Splitting a single file into shots**

> “use DaVinci Resolve’s Scene Detect window to automatically find the cut points and split it into individual clips” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 23, Using Scene Detection (mirrored copy))

> “Do not add a clip you want to use scene detection on to the Media Pool first.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 23, Using Scene Detection (mirrored copy))

> “Scene Cut Detection on the Timeline (Studio Version Only)” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 23, Using Scene Detection (mirrored copy))

In plain words: [STUDIO-ONLY] the command on the timeline. The free way is the older one in the Media page: right click the file in Media Storage, Scene Cut Detection, Auto Scene Detect, check the cut list, send it to the Media Pool. Useful for an old export of yours whose project is lost.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Relink missing clips | Right click in the Media Pool, Relink Selected Clips | Manufacturer, v18 |
| New location, same structure | Right click, Change Source Folder | Manufacturer, v18 |
| Reinterpret a clip | Right click, Clip Attributes | Manufacturer, v18 |
| Split one file into shots (free) | Media page, right click in Media Storage, Scene Cut Detection | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Copy your project’s test folder elsewhere and rename the old one.
2. Open the project and read the offline warning.
3. Relink with Relink Selected Clips.
4. Put the folder back and use Change Source Folder.
5. Interpret one 50 fps clip as 25 and play it.

Not verified: craft habits

- Do not rename or move media after importing. If you must, move the whole folder.
- Never fix an offline clip by importing the file a second time: relink it, so that trims and grades stay.

Looked for, not verified

- Whether your camera records 50 fps in your chosen format: check its menu and help guide before planning slow motion.

#### 3. Practice

Break the link of a test project on purpose and repair it in both ways. Then export a short edit as one file and split it again with scene detection.

Done when: you can bring every clip back online without losing a cut.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is lost when a file goes offline?
- Relink or Change Source Folder: what is the difference?
- Why does a 50 fps clip declared as 25 play in slow motion?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 22, Modifying Clips and Clip Attributes (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 23, Using Scene Detection (mirrored copy)

#### Lab for this day

#### Flashcards

- Offline → the address is wrong, the edit is safe.
- Clip Attributes → changes how Resolve reads a file.
- Scene detection on the timeline → Studio only; the Media page version is free.

### Giorno 66: Re-edit one scene using every edit type

#### Day 6 work plan (120 min)

| Time | What |
| --- | --- |
| 30 min | Read the marker list and plan one edit for each problem |
| 70 min | Re-edit the scene on assembly_v2 |
| 20 min | Check tracks and sync, export, write the list |

#### Where you are

Day 6 of week 11. You have the marker list from day 64. Today you re-edit one scene and use every edit of the week where it is the right one.

#### 1. Theory, and why

**Choose the edit from the result you want**

> “Three-point editing is a standard editorial method that’s shared with many other post-production applications” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy))

In plain words: Ask in this order. Must the timeline length stay? Overwrite, Replace, Fit to Fill. May it change? Insert, Ripple Overwrite, Append. Must what is below survive? Place on Top. Only the order is wrong? Shuffle. The same logic works in other editing programs.

#### 2. Documented commands

No new command today: you reuse the ones you know.

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate the assembly timeline and name it assembly_v2.
2. Protect the music: lock it or turn its Auto Select off.
3. Solve each marker with one edit and write which one.
4. Close the gaps, then check for red sync numbers.
5. Watch from start to end.

Not verified: craft habits

- One problem, one edit, then delete the marker.
- If two edits solve it, take the one that moves less.

#### 3. Practice

Assignment: deliver assembly_v2 as an export, a screenshot of the timeline with named tracks, and a list with at least six edits: marker, edit used, why. I grade the choice of edit, the sync and the tracks.

Done when: no marker is left, no accidental gap, no red sync number.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which edit did you use most, and why?
- Where did you have to protect a track?
- Which problem could no edit solve?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 39, Three- and Four-Point Editing (mirrored copy)

#### Lab for this day

#### Flashcards

- Length must stay → overwrite, replace or fit to fill.
- Keep what is below → Place on Top.
- Wrong order only → shuffle insert.

## Settimana 12

### Giorno 67: Transitions

Week 12 overview: genre, prerequisites, limits, drill

Genre: Shaping the picture on the Edit page (trasformare l’immagine nella pagina Edit)

Prerequisites (prerequisiti): A cut of the scene that works without any effect (week 11).

#### Core theory and causal logic

- A transition needs handles: spare picture beyond the cut. BM Reference Manual 18, ch. 47 · Using transitions · VERIFIED
- A composite mode is a sum of pixel values, with black 0 and white 1. BM Reference Manual 18, ch. 50 · Composite modes · VERIFIED
- Transforms start from the source resolution, so a 4K clip has room on a full HD timeline. BM Reference Manual 18, ch. 50 · Resolution independence · VERIFIED
- Two keyframes define a movement and the software computes the frames between. BM Reference Manual 18, ch. 53 · Keyframing · VERIFIED

#### Rec.709 8-bit ceiling (limite)

- Enlarging past the source pixels softens the picture, and the compression faults of the 8-bit file are enlarged with it. UNVERIFIED · query: source on enlargement of compressed 8-bit footage
- Frame Blend and Optical Flow create pictures the camera never recorded: check moving edges. BM Reference Manual 18, ch. 51 · Retime Process · VERIFIED

#### Stress drill (esercizio di recupero)

Without notes, on one ten second shot: an eased push to 1.2, half speed in the middle, a dissolve into the next shot. Then remove everything with the reset buttons.

#### Where you are

Week 11 was about where clips go. This week is about what the picture does: how one image gives way to the next, how it is framed, mixed, slowed and animated. You start with transitions.

#### 1. Theory, and why

**A transition says something, a cut says nothing**

> “Transitions are applied at edit points, and appear as editable objects in the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

> “A dissolve in the visual language of film generally denotes a passage of time or place.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

In plain words: The straight cut is the normal way to change shot, and you have used it for ten weeks. A dissolve asks the viewer to notice the change. Use it when time or place change and the story needs you to say so. Between two shots of the same conversation it reads as a mistake.

**Handles: the hidden material a transition needs**

> “If there is no overlap between the heads and tails of the two clips, you may not be able to add a transition where you want.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

> “You can automatically trim the incoming and outgoing sides of each selected edit point to create the overlap needed for adding the standard transition.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

In plain words: During a dissolve both shots are on screen. A needs picture after its Out, B needs picture before its In: these spare frames are the handles (code di sicurezza). For a centred transition of 1 s at 25 fps, each side needs about half: 12 or 13 frames (my arithmetic). This is why you start recording early and stop late.

**Add, align, change**

> “press Command-T (Timeline > Add Transition) to add the standard transition.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

> “Your choices are “Start on Edit,” “Center on Edit,” and “End on Edit.”” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

> “Video: A simple linear dissolve; the outgoing clip fades out as the incoming clip fades in.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy))

In plain words: Ctrl T (Command T on Mac) adds the standard transition, one second unless you change it in the User Preferences. Double click it to open the Inspector: length, alignment, style, ease. Option (Alt) T adds only the video one, Shift T only the sound crossfade.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add the standard transition | Select the edit point, Command (Ctrl) T | Manufacturer, v18 |
| Video only, or audio only | Option (Alt) T, or Shift T | Manufacturer, v18 |
| Change its length | Double click and use the Inspector, or drag its edge | Manufacturer, v18 |
| Remove it | Select it, Delete | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Pick a cut where both clips were trimmed well inside the recording.
2. Add a Cross Dissolve.
3. Try the three alignments.
4. Try one on a clip used from its very first frame and read the message.
5. Delete all but the ones you can justify.

Not verified: craft habits

- Name the reason for each transition. No reason, straight cut.
- One family of transitions in one film.

#### 3. Practice

Put one dissolve where time passes in your story and one fade to black at the end. Play both with sound. Remove them and compare.

Done when: you can explain what each transition tells the viewer, and you know why one can refuse to be added.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What are handles?
- Why does a dissolve need them on both sides?
- When is a dissolve the wrong choice?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 47, Using Transitions (mirrored copy)

#### Lab for this day

#### Flashcards

- Handles → spare frames beyond the cut, needed by a transition.
- Command (Ctrl) T → adds the standard transition.
- Dissolve → usually a passage of time or place.

### Giorno 68: Transform, crop and reframing

#### Where you are

Today you change the framing after the shoot: enlarge, move, rotate, crop. It is useful and it has a price in pixels, which you will learn to calculate.

#### 1. Theory, and why

**The Transform controls**

> “Zoom X and Y: Allows you to blow the image up or shrink it down. The X and Y parameters can be linked to lock the aspect ratio of the image” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “Position X and Y: Moves the image within the frame, allowing pan and scan adjustments to be made.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “Anchor Point X and Y: Defines the coordinate on that clip about which all transforms are centered.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

In plain words: They are in the Video panel of the Inspector. Keep X and Y linked, or faces get wider or taller. The anchor point is the pin around which the picture grows and turns: move it to a face and the zoom goes towards the face.

**What zooming costs**

> “the final resolution correctly uses the cleanest geometric transformation based on the maximum resolution available to each source clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

In plain words: Resolve starts from the original file, not from the reduced picture you see. A 4K clip is 3840 pixels wide and a Full HD timeline 1920: you can zoom up to 2 and still have one real pixel for each pixel of the screen. An HD clip on the same timeline has nothing to spare: every zoom above 1 invents pixels (arithmetic from the two sizes).

**Crop, Dynamic Zoom, and what is Studio**

> “Cropping a clip creates transparency so that whatever is underneath shows through.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy))

> “In this mode, the green box shows the starting size and position of the animated transform, while the red box shows the ending size and position of the animated transform.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “Smart Reframe (Studio Version Only)” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy))

In plain words: Crop cuts the edges away and lets the track below appear: tomorrow you use it. Dynamic Zoom makes a slow push or a pan with two boxes, green at the start and red at the end. [STUDIO-ONLY] Smart Reframe: in the free version you reframe by hand with Zoom and Position.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Zoom, move, rotate | Inspector, Video, Transform | Manufacturer, v18 |
| Cut the edges | Inspector, Video, Cropping | Manufacturer, v18 |
| Slow push or pan | Turn on Dynamic Zoom, drag the green and red boxes | Manufacturer, v18 |
| Reset a group | Reset button at the right of its title | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Zoom a 4K clip to 1.4 and move the face to a third of the frame.
2. Compare with an HD clip at the same zoom, full screen.
3. Turn on Dynamic Zoom and make a slow push.
4. Press Swap and watch the reverse.
5. Reset and keep only the version you prefer.

Not verified: craft habits

- Reframe to repair a composition or to make a second shot size, not to hide that you were undecided.
- Check focus at 100 per cent after a zoom.

#### 3. Practice

From one 4K shot make a wide and a closer version and cut between them. Say if the cut works, and why (think of shot size and of the 30 degree rule).

Done when: you know how far each of your clips can be enlarged without loss of real pixels.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why can a 4K clip be zoomed to 2 on a Full HD timeline?
- What does the anchor point do?
- Which reframing tool needs Studio?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy)

#### Lab for this day

#### Flashcards

- Zoom limit, 4K on HD → 2, before pixels are enlarged.
- Dynamic Zoom → green box is the start, red is the end.
- Smart Reframe → Studio only.

### Giorno 69: Opacity, composite modes and split screen

#### Where you are

Until now the upper track simply hid the lower one. Today both can be seen: through transparency, through a composite mode, or side by side.

#### 1. Theory, and why

**Opacity and composite modes**

> “Composite modes are effects that use various mathematical operations to combine one superimposed clip with another” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “black pixels have a value of 0, white pixels have a value of 1” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “All composite modes interact with the Opacity slider” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

In plain words: Put the second clip on V2. Opacity makes it see-through. A composite mode does a sum between the two pictures, pixel by pixel. With black 0 and white 1 you can predict it: multiply by 0 gives 0, by 1 gives the same value.

**Three families you will use**

> “black areas of either image are preserved (0 * n = 0) while white areas of either image have no effect on the output image (1 * n = n).” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “Screen is the inverse of Multiply, as it preserves the lightest parts of both images” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

> “Overlay combines useful aspects of both the Screen and Multiply composite modes” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy))

In plain words: Darken (Multiply): the white of the top layer disappears, good for dark writing on white paper. Lighten (Screen): the black disappears, good for light leaks, dust, smoke filmed on black. Contrast (Overlay): grain or texture over a picture. Your black cloth is useful with the second family.

**Split screen and picture in picture**

> “Video Collage is designed to make it easier to create grid-based layouts of multiple video layers to create different kinds of split-screen effects” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 164, Resolve FX Transform (Video Collage) (mirrored copy))

> “Cropping a clip creates transparency so that whatever is underneath shows through.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy))

In plain words: By hand: two tracks, crop each to half and move it into place. With more pictures, the Video Collage effect builds the grid. The Studio list does not name Video Collage: that is an absence in a list, not a promise, so check that yours shows no Studio badge or watermark. A small picture inside a big one is just Zoom and Position on V2.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Mix two clips | Upper clip, Inspector, Composite Mode | Manufacturer, v18 |
| Make it see-through | Inspector, Opacity | Manufacturer, v18 |
| Two pictures side by side | Crop and Position on two tracks, or Effects, Video Collage | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Put a clip on V1 and another on V2.
2. Lower the opacity to 50.
3. Try Multiply, Screen, Overlay, then set Normal.
4. Film a lamp or some steam in front of the black cloth and put it over a shot with Screen.
5. Build a two-part split screen by cropping.

Not verified: craft habits

- A composite must serve the story or it distracts.
- Name tracks: V2 overlay.

#### 3. Practice

Make one split screen of two actions that happen at the same time in your story, or a phone call with both people. Then one light or steam overlay with Screen.

Done when: you can choose a mode by asking which parts of the top picture should disappear.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which mode makes black disappear?
- Which makes white disappear?
- Why does Difference help compare two versions?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 50, Compositing and Transforms in the Timeline (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 164, Resolve FX Transform (Video Collage) (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 37, Using the Inspector in the Edit Page (mirrored copy)

#### Lab for this day

#### Flashcards

- Screen → black disappears, light stays.
- Multiply → white disappears, dark stays.
- Split screen by hand → crop and position on two tracks.

### Giorno 70: Retime and speed

#### Where you are

Speed is a storytelling tool: a slow gesture, a quick passage of time, a frozen instant. On day 65 you reinterpreted a 50 fps clip. Today you use the speed controls, and you see which frames are really shown.

#### 1. Theory, and why

**Constant speed and freeze**

> “Changes the speed of the selected clip by whatever percentage, frame rate, or duration you like.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “position the playhead over the frame you want to be the freeze frame, and choose Clip > Freeze Frame, or press Shift-R.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “If you want the speed change you’re about to make to ripple the Timeline” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

In plain words: Right click, Change Clip Speed. Decide whether the rest of the timeline should move (Ripple Sequence). A slower clip is longer: without ripple you see less of the action in the same slot.

**Variable speed: the retime controls**

> “Select a clip, and choose Clip > Retime Controls (Command-R).” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “audio that accompanies variable speed effects will be muted.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “five speed segments that start at 10% and increase progressively to 30%, 50%, 70%, and then 90%.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

In plain words: Ctrl R (Command R) shows a bar above the clip. Add speed points and give each segment its own speed: normal, slow on the action, normal again. A speed ramp makes the change gradual. Plan new sound, because the clip’s own audio goes silent.

**How missing frames are made**

> “Nearest: The most processor efficient and least sophisticated method of processing; frames are either dropped for fast motion, or duplicated for slow motion.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “Frame Blend: Also processor efficient, but can produce smoother results” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

> “two moving elements crossing in different directions or unpredictable camera movement can cause unwanted artifacts.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy))

In plain words: A 25 fps clip at half speed has only half the pictures needed. Retime Process, in the Inspector, decides what fills the gap: repeat (Nearest), mix neighbours (Frame Blend) or invent new frames (Optical Flow, the best when motion is simple, strange shapes when it is not). A 50 fps clip at half speed needs nothing invented. The Studio list marks Speed Warp, not Optical Flow.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Change speed | Right click, Change Clip Speed | Manufacturer, v18 |
| Variable speed | Clip, Retime Controls, Command (Ctrl) R | Manufacturer, v18 |
| Freeze a frame | Clip, Freeze Frame, Shift R | Manufacturer, v18 |
| Choose the method | Inspector, Retime and Scaling, Retime Process | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Set a 25 fps clip to 50 per cent and watch a moving hand.
2. Change the Retime Process and compare.
3. Do the same with a 50 fps clip.
4. Make a ramp on one gesture.
5. Freeze the last frame of a shot.

Not verified: craft habits

- Decide slow motion before shooting and record 50 fps for it.
- Slow one moment, not the whole scene.

#### 3. Practice

Make one gesture of your story slow with a ramp in and out. Export it twice, with Nearest and with Optical Flow, and write which you keep and why.

Done when: you can say, for a clip and a speed, whether frames are repeated, skipped or all used once.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why is 50 fps at 50 per cent smoother than 25 fps at 50 per cent?
- What happens to the sound in a variable speed effect?
- When does Optical Flow fail?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 51, Speed Effects (mirrored copy)

#### Lab for this day

#### Flashcards

- Command (Ctrl) R → Retime Controls.
- Nearest → repeats or drops frames.
- Optical Flow → invents frames from the motion.

### Giorno 71: Keyframes on the Edit page

#### Where you are

Yesterday the speed changed along the clip. The same idea works for almost any setting: you fix a value at one moment and another value later, and Resolve fills the way between.

#### 1. Theory, and why

**Two keyframes make a movement**

> “Most parameters in the Inspector of the Edit page can be keyframed, in order to create animated effects” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

> “It takes two keyframes at minimum to create an animated effect.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

> “Once you’ve added at least one keyframe to a parameter, all other adjustments you make to parameters in the Inspector” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

In plain words: A keyframe (fotogramma chiave) is a value pinned to a frame. Click the diamond next to Zoom at the start, move the playhead, change the zoom: the second keyframe appears by itself. Orange diamond: you are on a keyframe.

**The shape of the movement**

> “Eased keyframes create animated changes that begin slowly and accelerate to full speed, or slow down gradually to decelerate to a stop.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

> “right-click the orange keyframe button and choose Ease In, Ease Out, or Ease In and Out” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

In plain words: Linear moves at one speed and stops dead, like a machine. A real camera or hand starts and stops softly: that is ease. Choose it on the keyframe itself.

**See and edit them on the timeline**

> “that clip displays a pair of small buttons at the far right of its name bar in the Timeline, a Curve button and a Keyframe button.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

> “a motion path appears when you turn on the onscreen transform controls” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy))

In plain words: The Keyframe button opens a track where you can slide keyframes to change the timing. The Curve button shows the value as a line: the steeper the line, the faster the change. A keyframed position draws its path on the viewer.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Set a keyframe | Diamond button next to the setting | Manufacturer, v18 |
| Jump between keyframes | The two arrows by the diamond, or the bracket keys | Manufacturer, v18 |
| Soften a movement | Right click the orange diamond, Ease In and Out | Manufacturer, v18 |
| Open the curves | Clip, Show Curve Editor, Shift C | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Animate Zoom from 1.00 to 1.15 over a whole shot.
2. Watch it linear, then eased.
3. Animate Position to follow a face.
4. Open the curve editor and move one keyframe.
5. Reset and redo with half the movement.

Not verified: craft habits

- A movement that the viewer notices is usually too big or too fast.
- Two keyframes first; add a third only if needed.

#### 3. Practice

Give one still shot of your story a slow eased push towards the thing that matters. Then animate the opacity of a title or overlay in and out.

Done when: the movement starts and stops softly and you can change its duration without redoing it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why are two keyframes needed?
- What does ease change?
- What does a steep curve mean?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 53, Keyframing Effects in the Edit Page (mirrored copy)

#### Lab for this day

#### Flashcards

- Minimum keyframes → two.
- Ease In and Out → soft start and soft stop.
- Curve editor → Shift C.

### Giorno 72: Filters, effects and adjustment clips

#### Day 6 work plan (120 min)

| Time | What |
| --- | --- |
| 30 min | Plan a 30 to 45 second sequence with one reason for each effect |
| 70 min | Build it on a copy of your timeline |
| 20 min | Export, screenshot, write the reasons |

#### Where you are

Day 6 of week 12. One last family: effects from the library, and the adjustment clip that applies them to many shots at once. Then you use each tool of the week once, for a reason.

#### 1. Theory, and why

**Filters and their order**

> “All effects that you can add to your edit, including filters, transitions, titles, and generators, are found in the Effects panel.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy))

> “To rearrange the order of multiple video filters applied to a clip: Click the move up or move down buttons in any filter’s title bar” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy))

In plain words: Drag a filter on a clip, adjust it in the Effects tab of the Inspector, switch it off to compare. Two filters work in the order shown, so changing the order can change the picture.

**One change, many clips**

> “any filters or other effects that are applied to the Adjustment clip are also applied to all clips underneath it.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy))

> “choose Edit > Paste Attributes (Option-V)” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy))

> “creates an entirely new media file that replaces the original clip on the Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy))

In plain words: An adjustment clip on the top track changes everything below it, and you remove it in one move. Paste Attributes copies chosen settings from one clip to others. Render in Place turns a heavy clip into a new light file, and Decompose to Original brings the settings back.

**What the free version does not have**

> Summary: The list of differences marks many Resolve FX as Studio, among them Film Grain, Lens Blur, Lens Flare, Motion Blur, Noise Reduction, Sharpen, Soften and Sharpen, and Stylize. (Blackmagic Design, DaVinci Resolve 18.5, Studio and iPad Features (mirrored copy))

In plain words: [STUDIO-ONLY] these effects. You can often find them in the library anyway: a watermark or a Studio badge tells you. Free alternatives come in the color weeks (blur and sharpen palettes, week 18).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Apply an effect | Drag it from the Effects Library onto the clip | Manufacturer, v18 |
| One effect on many clips | Effects, Adjustment Clip, on the track above | Manufacturer, v18 |
| Copy settings | Command (Ctrl) C, then Option (Alt) V | Manufacturer, v18 |
| Bake a heavy clip | Right click, Render in Place | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Add one filter and switch it off and on.
2. Put an adjustment clip over three shots and reframe them all a little.
3. Paste the Transform settings of one shot to another.
4. Render in Place one retimed clip, then decompose it.
5. Remove every effect that has no purpose.

Not verified: craft habits

- Write on the timeline, with a marker, why an effect is there.
- Effects after the cut is stable.

#### 3. Practice

Assignment: a sequence of 30 to 45 seconds that uses once each: a transition, a reframing, a two-layer composite or split screen, a speed change, a keyframed movement and an adjustment clip. Deliver the export, a timeline screenshot and one line of reason per effect. I grade the reasons first.

Done when: each of the six tools appears once and you can defend it.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which effect would you remove first, and why?
- When is an adjustment clip better than Paste Attributes?
- Which effects of the list are Studio?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 46, Editing, Adding, and Copying Effects and Filters (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18.5, Studio and iPad Features (mirrored copy)

#### Lab for this day

#### Flashcards

- Adjustment clip → its effects apply to everything below.
- Option (Alt) V → Paste Attributes.
- Studio effects → for example Film Grain and Noise Reduction.

## Settimana 13

### Giorno 73: Compound clips and nested timelines

Week 13 overview: genre, prerequisites, limits, drill

Genre: Organising and locking the cut (organizzare e chiudere il montaggio)

Prerequisites (prerequisiti): The scene re-edited in week 11 and shaped in week 12.

#### Core theory and causal logic

- A nested timeline is edited once and used elsewhere, but its block does not change length by itself. BM Reference Manual 18, ch. 42 · Nested timelines · VERIFIED
- Live Save keeps the present state, backups keep earlier states. BM Reference Manual 18, ch. 4 · Project Save and Load · VERIFIED
- The standard title safe area is the inner 80 per cent of the frame. BM Reference Manual 18, ch. 48 · Safe areas · VERIFIED
- After picture lock no more editorial changes are made: color and sound are built on it.

#### Rec.709 8-bit ceiling (limite)

- A new export never adds quality to 8-bit Rec.709 footage, it can only keep or lose it. UNVERIFIED · query: source on re-encoding 8-bit footage
- Smooth Cut invents in-between pictures: check faces and hands frame by frame. BM Reference Manual 18, ch. 31 · Adding Smooth Cuts · VERIFIED

#### Stress drill (esercizio di recupero)

Without the mouse: set In and Out, make three edits, add a marker, a transition and a version of the timeline. Note where you had to reach for the mouse.

#### Where you are

Your cut has grown: many clips on several tracks. Today you group them. A block of clips can behave as one, and a whole timeline can be used inside another. This is different from the Take Selector of day 58, which keeps alternatives for one place.

#### 1. Theory, and why

**Three containers, three jobs**

> “Take Selectors, compound clips, and nested timelines all appear as a single clip in the Timeline, but they all organize multiple clips in different ways.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “Compound clips and nested timelines let you organize multiple clips horizontally, so that you can manage long or short sequences of clips within an edit as a single clip, when convenient.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: A Take Selector stacks alternatives. A compound clip (clip composta) packs a piece of your edit. A nested timeline (timeline annidata) is a whole timeline used as a clip.

**Compound clips**

> “This allows you to work with a block of clips as if it were a single unit, governed by a single set of Inspector controls, and able to be connected to another clip in your timeline by a single transition.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “The Timeline updates with the contents of the compound clip, which you can re-edit at your discretion.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “The compound clip is replaced by the individual clips it was made from.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: Select the clips, right click, New Compound Clip, give it a name. Open in Timeline lets you change what is inside; the path at the bottom left of the timeline brings you back. Decompose in Place undoes the packing.

**Nested timelines**

> “Timelines, and sections of timelines, can be edited inside other timelines, either partially or whole.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “Editing an original timeline does nothing to change the duration of nested instances of that timeline inside other timelines.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

> “If you trim or delete clips in the original timeline that appear in nested instances of that timeline, then those areas of the nested timeline simply go black.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy))

In plain words: Make one timeline for each scene and drag them, in order, into a master. Each scene stays small and easy to work on. The price: the block in the master keeps its old length. After you shorten a scene, check the master for black.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Group clips | Select them, right click, New Compound Clip | Manufacturer, v18 |
| Change what is inside | Right click, Open in Timeline | Manufacturer, v18 |
| Undo the group | Right click, Decompose in Place | Manufacturer, v18 |
| Use a timeline as a clip | Drag it from the Media Pool into another timeline | Manufacturer, v18 |
| Edit its source clips instead | Turn on Edit, Decompose Compound Clips on Edit | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate your timeline first.
2. Select three clips of one moment and make a compound clip.
3. Open it, trim one clip, return with the path control.
4. Decompose it.
5. Make two scene timelines and drag them into a master. Shorten one scene and look at the master.

Not verified: craft habits

- Name a compound clip after its content, not “Compound Clip 1”.
- Group only when the group is useful: one effect, one transition, one scene to move.

#### 3. Practice

Divide your story into two or three scene timelines and build a master from them. Write one advantage and one problem you found.

Done when: for a given need you can say: alternatives, a block, or a whole scene.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- How does a compound clip differ from a Take Selector?
- What happens in the master when you shorten a clip inside a scene?
- How do you get the separate clips back?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 42, Take Selectors, Compound Clips, and Nested Timelines (mirrored copy)

#### Lab for this day

#### Flashcards

- Compound clip → several clips packed as one, can be decomposed.
- Nested timeline → a timeline used as a clip inside another.
- After shortening a nested scene → check the master for black.

### Giorno 74: Timeline versions

#### Where you are

The cut will change again. Today you learn how to keep what you had: copies made on purpose, copies made by the program, and a way to see what changed between two of them.

#### 1. Theory, and why

**A version is a copy made on purpose**

> “You can also duplicate existing timelines in preparation for saving a copy prior to making modifications, or as a starting point for a different version of your content.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “The duplicate timeline appears with “copy” appended to the name.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “Just the timeline and its associated clip information are exported; none of the actual media files are included.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

In plain words: Right click the timeline in the Media Pool, Duplicate Timeline, and rename it at once with a number and the intention: story_v02_shorter. A single timeline can also travel to another project as a .drt file, without the video.

**Keep old versions without paying for them**

> “Disabled timelines are never loaded into RAM, have no effect on the speed at which a project opens, saves, exports, or loads, and have no effect on program performance.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “A disabled timeline cannot be opened in any page of DaVinci Resolve.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

In plain words: Ten versions can slow a small computer. Disable the old ones: they stay in the Media Pool and wake up with Enable Timeline.

**The safety nets that work by themselves**

> “Enabled by default, Live Save is a progressive, fast, always-on autosave mechanism that “saves as you go.”” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “By default, a new backup is saved every 10 minutes, resulting in six backups within the last hour.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “Restoring a timeline backup does not overwrite your current timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “Opening a project backup does not overwrite the original project; project backups are always opened as independent projects.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

In plain words: Live Save keeps the present: it overwrites the past. Backups keep the past. Turn on Timeline Backups and Project Backups in the User Preferences. By default they are written on the scratch disk, so they do not protect you from a broken disk: that is the job of the archive on another drive (day 44).

**See what changed**

> “Right-click a second timeline in the Media Pool, and choose Compare With Current Timeline.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “This lets you have two (or more) timelines open at the same time, making it easy to edit clips from one timeline to another.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

In plain words: The comparison window marks the sections that differ. Tabs and stacked timelines (Timeline View Options) show two cuts one above the other, so you can drag a moment from the old one into the new one.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Duplicate | Right click the timeline, Duplicate Timeline | Manufacturer, v18 |
| Put an old version to sleep | Right click, Disable Timeline | Manufacturer, v18 |
| Turn on automatic copies | User Preferences, Project Save and Load: Timeline Backups and Project Backups | Manufacturer, v18 |
| Go back to an automatic copy | Right click the timeline, Restore Timeline Backup | Manufacturer, v18 |
| Compare two versions | Right click the other one, Compare With Current Timeline | Manufacturer, v18 |
| Export one timeline | File, Export, Export AAF, XML, DRT | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate your story timeline and rename both.
2. Change the opening in the new one.
3. Compare the two.
4. Switch on the two kinds of backup.
5. After ten minutes of work, restore one and check that it appears as a new timeline.

Not verified: craft habits

- One naming scheme: story_v01, story_v02.
- One line per version about what you tried.
- Never make a risky change on the only copy.

#### 3. Practice

On a duplicate, make your story 20 per cent shorter. Compare it with the previous version and write which you keep and why.

Done when: you can return to any earlier state without fear.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the difference between Live Save and a backup?
- What does restoring a timeline backup overwrite?
- What does a .drt file not contain?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy)

#### Lab for this day

#### Flashcards

- Duplicate Timeline → a version you make on purpose.
- Restore Timeline Backup → creates a new timeline, overwrites nothing.
- .drt → one timeline, no media.

### Giorno 75: Titles, generators and stills

#### Where you are

On day 28 you added a plain title. Today you control its look, keep it inside the safe area, reuse a style, and add two sources that were not recorded by your camera: generators and still images.

#### 1. Theory, and why

**Which title, and its controls**

> “Titles and generators can be edited much like any other clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “The Title panel contains all of the text editing, styling, and sizing controls used to edit the contents and look of a title in your project, including the Rich Text, Drop Shadow, Stroke, and Background parameters.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “An advanced title generator based on the title generation tools on the Fusion page.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

In plain words: Text and Lower 3rd (the name line, sottopancia) are enough for this film. With rich text you select some letters and style only those. Shadow, stroke and background make words readable on a busy picture. Text+ and the Fusion titles are templates built in Fusion: use them as they are from the Effects Library; this course does not build Fusion nodes for text.

**Safe areas: the rule that was missing**

> “choose View > Safe Area > On.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “An outline showing the outer 90% action safe area of the frame.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “An outline showing the outer 80% title safe area of the frame.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “The default values are 93% for Action Area and 90% for Title Area.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

In plain words: On day 28 no manufacturer rule had been read. Here it is. Keep text inside the inner frame. The last quotation refers to the custom overlay you can switch on in the preferences, which has its own starting values.

**Reuse a style, and generators**

> “you can drag any title from the Timeline to the Media Pool, and it will be saved as a separate clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “Generators, with the exception of Solid Color, lack editable parameters other than the Composite, Transform, Cropping, and Dynamic Zoom parameters that are standard for every clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

In plain words: Make the name line once, save it, use it for every person: the family look comes for free. A generator is a picture that Resolve makes. Solid Color is a background for a title or a black pause; the grey ramps and colour bars are pictures with known values, useful later to learn the scopes.

**Still images**

> “By default, imported stills are 10 seconds long, but you can extend a still image’s Out point to a maximum of 17 hours and 40 minutes in length” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> “still image clips have the same Composite, Transform, Cropping, Retime, and Scaling attributes as any other clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

> Summary: The table of still formats marks transparency (alpha channel) as present in .png and .tif and absent in .jpg. (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy))

In plain words: A photo, a drawing, a logo. A PNG with transparency sits over your picture; a JPG brings its full rectangle. A still can move: you know Dynamic Zoom (day 68) and keyframes (day 71).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Change the look of a title | Inspector, Video, Title panel | Manufacturer, v18 |
| Show the safe areas | View, Safe Area, On | Manufacturer, v18 |
| Keep a title style | Drag the title from the timeline to the Media Pool | Manufacturer, v18 |
| Add a generator | Effects Library, Toolbox, Generators | Manufacturer, v18 |
| Add a still | Import it like a clip and edit it in | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Add a lower third and type a name.
2. Show the safe areas and move the text inside the inner frame.
3. Add a soft shadow.
4. Drag the title to the Media Pool and use it again.
5. Put a Solid Color under a title.
6. Import a PNG and a JPG and compare them over a shot.

Not verified: craft habits

- One font family for the whole film.
- Titles on their own top track, named “titles”.
- Read every text aloud once: spelling errors are seen by everyone.

#### 3. Practice

Make the opening title and a name line for your story in one style, both inside title safe. Add one still that the story needs, with a slow movement.

Done when: the two titles look like one family and sit inside the safe area.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- How does Text+ differ from Text?
- What share of the frame is title safe in the standard overlay?
- Which still format keeps transparency?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 48, Titles, Generators, and Stills (mirrored copy)

#### Lab for this day

#### Flashcards

- Title safe (standard overlay) → the inner 80% of the frame.
- PNG → can carry transparency.
- Default length of an imported still → 10 seconds.

### Giorno 76: The Cut page in depth and Quick Export

#### Where you are

On day 25 you met the Cut page: Source Tape and Append. Today you trim there, use its transition buttons on a jump cut, and make a quick copy to watch.

#### 1. Theory, and why

**Trimming on the Cut page**

> “When trimming on the main track (track 1) in the Cut page, you can disable the automatic rippling of the clips on that track.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 29, Trimming in the Cut Page (mirrored copy))

> “Moving or resizing clips on Track 2 and above only moves or resizes that one clip; other clips in the Timeline are not rearranged and the Timeline is not rippled when you do this.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 29, Trimming in the Cut Page (mirrored copy))

> “You can double-click any edit point between two clips in the Timeline or Upper Timeline to open up the Trim Editor” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 29, Trimming in the Cut Page (mirrored copy))

In plain words: On track 1 the Cut page closes and opens space by itself: it ripples (day 20). Above track 1 it does not. The Ripple On button switches this off, or you hold Option (Alt) while dragging. The Trim Editor shows the two sides of a cut as two strips of frames.

**The jump cut and Smooth Cut**

> “Smooth Cuts are special-purpose transitions designed to make short jump cuts in the middle of a clip unnoticeable.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 31, Video and Audio Effects in the Cut Page (mirrored copy))

> “The more motion there is in the background of the shot, and the more the speaker changes position, the harder it will be to get a useful result using Smooth Cut.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 31, Video and Audio Effects in the Cut Page (mirrored copy))

> “2- to 6-frame Smooth Cut transitions often work best to disguise jump cuts.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 31, Video and Audio Effects in the Cut Page (mirrored copy))

In plain words: You remove a hesitation from a person speaking to camera and the head jumps. Smooth Cut computes in-between pictures from the two sides. It can work with a still background and a small change. Otherwise cover the cut with B-roll (day 26).

**Quick Export**

> “You can choose File > Quick Export to use one of a variety of export presets to export your program from any page of DaVinci Resolve.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy))

> “If no timeline In or Out points have been set, the entire timeline will be exported.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy))

> “To use custom export options, you can use the Deliver page.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy))

In plain words: For a copy to watch on the phone or to send for comments. The master with your own settings still comes from the Deliver page (day 46).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Stop the automatic ripple | Ripple On button, or hold Option (Alt) while trimming | Manufacturer, v18 |
| Fine trim one cut | Double click the edit point to open the Trim Editor | Manufacturer, v18 |
| Split at the playhead | Command (Ctrl) Backslash | Manufacturer, v18 |
| Dissolve or Smooth Cut | The buttons under the Media Pool | Manufacturer, v18 |
| Quick copy | File, Quick Export | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Open the Cut page on a duplicate timeline.
2. Shorten a clip on track 1 and watch the rest move.
3. Repeat while holding Option (Alt).
4. Double click a cut and trim it in the Trim Editor.
5. Remove a hesitation and try a Smooth Cut of 4 frames.
6. Quick Export and watch the file on another screen.

Not verified: craft habits

- Cut page for broad moves, Edit page when several tracks need care.
- Judge the exported file, not only the timeline.

#### 3. Practice

On a duplicate, remove two hesitations or dead moments. Solve one with Smooth Cut and one with B-roll or a shot change. Quick Export, watch on the phone, write which solution shows.

Done when: you can predict when a Smooth Cut will fail, and you have watched a file outside Resolve.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which track ripples by itself on the Cut page?
- Why does a moving background defeat Smooth Cut?
- When do you use Quick Export and when the Deliver page?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 29, Trimming in the Cut Page (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 31, Video and Audio Effects in the Cut Page (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy)

#### Lab for this day

#### Flashcards

- Cut page, track 1 → trimming ripples by itself.
- Smooth Cut length → often best at 2 to 6 frames.
- Quick Export with no In and Out → exports the whole timeline.

### Giorno 77: Interface, preferences and keyboard shortcuts

#### Where you are

After thirteen weeks you know what you use every day. Today you shape the program around that: panels and layouts, preferences, keyboard shortcuts and names that write themselves.

#### 1. Theory, and why

**Panels, focus and layouts**

> “clicking an item or control within a particular panel makes that panel the active panel, which serves to direct keyboard shortcuts that are shared among many panels to the particular panel you’re using.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy))

> “When on, a red line at the top of the active panel indicates that it has focus.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy))

> “choose Workspace > Layout Presets > Save Layout As Preset.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy))

> “If you don’t like the current layout and you want to go back to the default, choose Workspace > Reset UI Layout.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy))

In plain words: A shortcut that seems dead usually went to another panel. Switch on the focus indicator in the UI Settings of the User Preferences. Arrange the panels as you like and save them; Reset brings the original back.

**Preferences are not Project Settings**

> “The DaVinci Resolve Preferences window contains workstation-specific settings for customizing how DaVinci Resolve works, divided into System and User panes” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “This preference limits the total amount of system memory that Resolve uses, keeping memory available for other applications.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “If you’ve updated certain System Preferences, you’ll be prompted to restart DaVinci Resolve” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

In plain words: Preferences say how the program works on this computer (System) and for you (User): memory, disks, saving, default editing values. Project Settings (day 14) say how this film behaves: frame rate, resolution. Look in the right window.

**Keyboard Customization**

> “This window lets you choose which set of keyboard shortcuts you want to use, discover which keyboard shortcuts are available, or create your own custom keyboard mappings” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “To see what command a particular key of the keyboard is mapped to, you can click any combination of modifier and other keys on the virtual keyboard at the top of this window.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “keyboard shortcuts can only be remapped to commands that functionally exist within DaVinci Resolve” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy))

> “All keyboard shortcuts that use the Option key in macOS use the ALT key in Windows and Linux, and all keyboard shortcuts that use the Command key in macOS use the Control key in Windows and Linux.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy))

In plain words: It answers two questions: what does this key do, and which key does this command? You can load a set that imitates another editing program, or save your own. While you study, keep the DaVinci Resolve default, because every lesson uses it.

**Names that write themselves**

> “you can use “metadata variables” that you can add into supported text fields that let you reference other metadata for that clip.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Using Variables and Keywords (mirrored copy))

> “Type the percentage sign (%) and a scrolling list appears showing all variables that are available.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Using Variables and Keywords (mirrored copy))

> “for clips where a referenced metadata field is empty, no characters appear for that corresponding metadata variable’s tag” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Using Variables and Keywords (mirrored copy))

In plain words: Put scene, shot and take variables in the clip name and the Media Pool reads 12_A_3 instead of C0047. The same works for the file name on the Deliver page. It only works if the fields are filled (day 53).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Save a layout | Workspace, Layout Presets, Save Layout As Preset | Manufacturer, v18 |
| Original layout | Workspace, Reset UI Layout | Manufacturer, v18 |
| Open the preferences | DaVinci Resolve, Preferences, or Command (Ctrl) Comma | Manufacturer, v18 |
| Open the shortcut editor | DaVinci Resolve, Keyboard Customization | Manufacturer, v18 |
| Insert a variable | Type % in a field that accepts variables | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Switch on the focus indicator.
2. Arrange the Edit page and save the layout as “edit”.
3. Reset, then load your preset.
4. In Keyboard Customization search “ripple” and read the list.
5. Give five clips a name made of scene, shot and take variables.

Not verified: craft habits

- Learn the key the third time you open the same menu.
- Save your own preset instead of changing the default one.
- If you change computer, export your layout and your keys.

#### 3. Practice

Write from memory the fifteen shortcuts you use most. Check them in Keyboard Customization, correct them, repeat tomorrow.

Done when: fifteen shortcuts without looking.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why can a shortcut do nothing?
- Which window holds the frame rate, and which the memory limit?
- What appears if a variable points to an empty field?

#### Sources for this day

- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 2, Using the DaVinci Resolve User Interface (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 4, System and User Preferences (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Using Variables and Keywords (mirrored copy)

#### Lab for this day

#### Flashcards

- Command (Ctrl) Comma → opens the Preferences.
- Focus → the panel that receives the shortcuts.
- % in a text field → inserts a metadata variable.

### Giorno 78: Picture lock of the story

#### Day 6 work plan (120 min)

| Time | What |
| --- | --- |
| 30 min | Three viewing passes with notes |
| 60 min | Last corrections and titles |
| 30 min | Lock, export, archive, send |

#### Where you are

Thirteen weeks in. Your story has been planned, shot, catalogued, assembled, re-edited and shaped. Today you decide that the picture is finished. Color and sound will be built on top of it.

#### 1. Theory, and why

**What picture lock means**

> Summary: The picture is “locked”, which “means that no more editorial changes can be made.” (Frame.io workflow guide, editing stages)

> Summary: Color, sound and finishing start from the locked picture; changes after that can “cause all sorts of issues (and extra costs).” (Frame.io workflow guide, editing stages)

In plain words: It is a decision, not a button. From now on every frame stays where it is, because a sound under a gesture and a grade on a shot are both attached to exact frames. If you cut two seconds later, everything after them has to be checked again.

**Three viewing passes**

> Summary: In Murch’s order, emotion and story weigh far more than geometry. (Walter Murch, Rule of Six (University of Texas course page summarising the book))

> “The last thing most editors want to do is draw attention to the editing itself.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: First, as a viewer, without stopping: did I feel it and understand it? Second, with the sound off: do the pictures alone lead me? Third, technical: gaps and one-frame flashes, media offline, clips left disabled, red sync numbers (day 63), spelling and safe area of the texts. One pass, one question: you cannot look for everything at once.

**Secure the locked version**

> “You can also duplicate existing timelines in preparation for saving a copy prior to making modifications, or as a starting point for a different version of your content.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy))

> “If no timeline In or Out points have been set, the entire timeline will be exported.” (Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy))

In plain words: Duplicate and name it story_LOCK. Disable the older versions. Export the timeline as .drt. Clear In and Out, then Quick Export a reference file: it records how the locked film looks and sounds. Archive project and media on a second drive (day 44).

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Freeze the version | Duplicate Timeline and name it story_LOCK | Manufacturer, v18 |
| Keep the decisions apart | File, Export, Export AAF, XML, DRT | Manufacturer, v18 |
| Reference file | File, Quick Export | Manufacturer, v18 |
| Project and media together | Project Manager, right click the project, Archive | Manufacturer, v18 |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Watch once without stopping and write at most five notes.
2. Watch once with no sound.
3. Do the technical pass.
4. Fix, then duplicate and name the locked timeline.
5. Export, archive, and put new wishes in a list instead of the timeline.

Not verified: craft habits

- Sleep once between the last change and the lock.
- After the lock, write ideas down; do not make them.

Looked for, not verified

- Checklists used by professional facilities before a picture lock: not read.

#### 3. Practice

Assignment for month 3. Deliver: story_LOCK as MP4, a screenshot of the timeline, your list of versions with one line each, and three things you would still change with the reason you accept them. I grade story clarity first, then editing choices, then the technical pass.

Done when: one locked timeline, one reference file and one archive exist.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why lock before color and sound?
- What is in a .drt and what is in an archive?
- Which of your notes did you refuse, and why?

#### Sources for this day

- Frame.io workflow guide, editing stages
- Walter Murch, Rule of Six (University of Texas course page summarising the book)
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 34, Creating and Working with Timelines (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 32, Quick Export (mirrored copy)
- Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy)

#### Lab for this day

#### Flashcards

- Picture lock → no more editorial changes.
- Three passes → viewer, silent, technical.
- After the lock → write changes down, do not make them.

## Settimana 31

### Giorno 181: Narrative editing

#### Where you are

You have shot your short film and catalogued the footage. Now you have many clips and no film. This week you turn footage into a story. Today's question: what does the viewer need in order to follow someone?

#### 1. Theory, and why

**The engine of a story**

> “A protagonist pursuing a goal confronted by obstacles.” (R. Sharman, Moving Pictures, chapter on narrative)

> “The antagonist's role is to stop the hero from reaching their goal.” (R. Sharman, Moving Pictures, chapter on narrative)

In plain words: If you cannot name who wants what and what is in the way, no edit will fix the film. These three words are your test for every shot: does it show the person, the goal or the obstacle?

**Three acts**

> Act one “introduces the protagonist, sets up their world, and clarifies the goal they'll be pursuing for the rest of the story.” (R. Sharman, Moving Pictures, chapter on narrative)

> Summary: In act two the protagonist confronts obstacles one after another, and the stakes typically “get higher every time.” (R. Sharman, Moving Pictures, chapter on narrative)

> Act three is “all about our protagonist rallying to overcome that last obstacle.” (R. Sharman, Moving Pictures, chapter on narrative)

In plain words: The structure answers three viewer questions in order: who is this and what do they want, what stands in the way, do they get there. Even a two-minute film can be read this way.

**What happens and what it is about**

> “it's important to distinguish between a plot – what happens in a film – and a theme” (R. Sharman, Moving Pictures, chapter on narrative)

In plain words: Plot is the chain of events, theme is the idea under them. "A man looks for his keys" is plot. "He is not ready to leave" could be the theme. When two shots are equally good, the theme helps you choose.

**Recall: ellipsis (day 18)**

> “ellipsis, an edit that slices out time or events we don't need to see to follow the story.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: You used an ellipsis on day 18 in a very short spot. Now it works on a whole story: you do not show every step to the door. If the viewer can fill the gap, the cut is free. This is often where a slow film gets shorter without losing anything.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Keep a previous version (day 74) | Duplicate your timeline before big changes | Manufacturer |
| First pass | The first timeline is called the rough cut | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Watch all your selects once without cutting.
2. Create a timeline named short_v01_story.
3. Add the shots in story order and drop a marker (M, day 64) where each act begins.

Not verified: craft habits

- Write the story in three sentences before touching the timeline, one per act.
- Write each shot on a paper card and try orders on a table first.

Looked for, not verified

- The distinction between "story" and "plot" used in film studies, and cause and effect in narrative (usually taught from Bordwell and Thompson, Film Art): I did not read a passage, so I do not teach it here.

#### 3. Practice

Write the three sentences of your short (one per act). Then build short_v01_story with only the shots that serve one of them.

Done when: you can point at any shot and say which act it serves and why.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Who is your protagonist, what do they want and what stops them?
- What is your plot and what is your theme?
- Name one moment you can skip with an ellipsis, and why the viewer will still follow.

#### Sources for this day

- R. Sharman, Moving Pictures, chapter on narrative
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Flashcards

- The engine of a story, in three parts? → Protagonist, goal, obstacles.
- What does act one do? → Introduces the protagonist, their world and their goal.
- Plot or theme: what happens? → Plot.

### Giorno 182: Pacing

#### Where you are

You have an order of events. Today you decide how fast they arrive. The same shots in the same order can feel calm or urgent.

#### 1. Theory, and why

**Pace serves the story**

> “The real artistry of editing is achieved in the pacing of the clips you assembled in the timeline.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> “I mean the pace of the finished film, how the edits speed up or slow down to serve the story” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: There is no best speed. Ask what the character feels at that point of the story, and whether the viewer should have time to think.

**Rhythm is perceived**

> Rhythm: “The perceived rate and regularity of sounds, series of shots, and movements within the shots.” (Yale Film Analysis guide, editing)

In plain words: Cuts are only one ingredient. A long shot with fast movement and loud sound can feel quicker than three short still ones. So judge rhythm by playing the film with sound, not by looking at clip lengths.

**Recall: time to read (day 3)**

> “there's a scientific term for how long it takes us to register visual information: the content curve.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: You met this on day 3. Apply it to your own film: a new or complex picture needs more time than a simple or familiar one. If you cut before it is read you create confusion, which can be useful only when you want it.

**Montage as feeling**

> Summary: Eisenstein's Odessa Steps sequence is described as “A collage of moving images designed to create an emotional effect rather than a logical narrative sequence.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: Soviet montage used the collision of images to produce a reaction. It is one school. Continuity editing, which you have practised since week 1, aims at the opposite: a smooth story where the cut goes unnoticed.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Trim edit mode | T: trims ripple the timeline | Manufacturer |
| Keep the slower version | Duplicate the timeline before speeding up | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate short_v01_story as short_v02_pace.
2. Mark the most tense moment of the film with a marker.
3. Shorten the shots as you approach it and leave longer ones after it.

Not verified: craft habits

- Watch once without looking at the timeline and note where your attention drops.
- Change pace for a reason you can say in one sentence.

Looked for, not verified

- Eisenstein's five methods of montage (metric, rhythmic, tonal, overtonal, intellectual): I found only a student summary, so they are not part of the lesson until I read a textbook or Eisenstein's own essay.
- Murch's theory linking cuts to blinking: not read.

#### 3. Practice

Make two pacing versions of one minute: one even, one that accelerates towards your tense moment. Watch both a day apart.

Done when: you can say which version you keep and what it does to the viewer.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Why can two shots of equal length feel different in speed?
- What does Soviet montage aim for, compared with continuity editing?
- Where in your film should the viewer have time to think?

#### Sources for this day

- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Yale Film Analysis guide, editing

#### Flashcards

- What is rhythm (Yale)? → The perceived rate and regularity of sounds, shots and movements.
- What is the content curve? → The time needed to register visual information.
- What does pace serve? → The story.

### Giorno 183: Versions of the short

#### Where you are

You already know how to keep a version safe. Today you use that on a film of your own: you try three changes that may fail, and each one teaches you something about the story.

#### 1. Theory, and why

**Stages of an edit**

> “The assembly edit is usually very close to the script and includes every line and piece of action that was shot.” (Frame.io workflow guide, editing stages)

> “The first pass at developing a timeline is called the rough cut.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Summary: The fine cut is a later version, shown to producers and others involved in the production. (Frame.io workflow guide, editing stages)

In plain words: The stages are a way to work from large to small. First everything, then structure, then detail. Polishing a cut in a scene that may be removed wastes time. The two sources divide the early stages slightly differently, which is normal: the names are habits of the trade.

**One version, one question**

> “it's a good idea to duplicate your timeline so you can return to a previous version if necessary.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: The tools are the ones you know: timeline versions (day 74), markers (day 64) and the Take Selector (day 57). What is new is how you use them on a whole film: before you duplicate, write the question the version answers, for example “does the film work without the first shot?”.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| New version (day 74) | Duplicate the timeline | Manufacturer |
| Note on a frame (day 64) | Marker | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate the latest timeline and name it with number and question: short_v03_no_opening.
2. Make only the change that answers the question.
3. Watch it whole, write the answer in a marker note, then keep or drop it.

Not verified: craft habits

- One version, one idea.
- Write in a text file what each version tried and what you decided.

#### 3. Practice

Create three versions of your short: one without the first shot, one that starts from the middle of act two, one 20% shorter.

Done when: all three play from start to end and your notes say what each one teaches you.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- Which question does each of your three versions answer?
- What is the difference between a rough cut and a fine cut?
- Which version surprised you, and why?

#### Sources for this day

- Frame.io workflow guide, editing stages
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Flashcards

- Which edit includes every line and action shot? → The assembly edit.
- First pass of a timeline? → Rough cut.
- How many questions per version? → One.

### Giorno 184: Two versions of a scene

#### Where you are

Today is the heart of the week. You cut the same scene twice and the viewer lives two different films, because you change what they know and when.

#### 1. Theory, and why

**Recall: meaning comes from the pair (days 2 and 19)**

> “He had a hunch that the power of cinema was not found in any one shot, but in the juxtaposition of shots.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

> Summary: In Kuleshov's experiment the same actor's face seemed hungry, sad or longing depending on the image placed before it. (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: You know the Kuleshov effect from day 2 and from the listener's face on day 19. Here it is a repair tool: an actor's neutral look is raw material, so when a performance feels wrong, try changing the shot next to it before reshooting.

**Surprise or suspense**

> Hitchcock, on a bomb the audience does not know about: “we have given the public fifteen seconds of surprise at the moment of the explosion.” (David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table)

> When the audience knows: “we have provided them with fifteen minutes of suspense.” (David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table)

In plain words: The event is identical. The only change is when the viewer learns about it. In editing terms: show the threat early and the ordinary conversation becomes tense; hide it and you get one sharp shock.

**Who knows what**

> “You can confine the narration to what only a character knows” (David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table)

> “By widening the audience's knowledge somewhat, you can build suspense;” while “by confining it, you can make the audience share the character's surprise.” (David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table)

In plain words: Decide for each scene: does the viewer know less than the character, the same, or more? Every cut to a detail the character has not seen widens the viewer's knowledge.

**Two lines at once**

> Summary: Cross-cutting, also called parallel editing, is “cutting back and forth between two or more narratives.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: Alternating a person who waits with a person who is on the way lets the viewer compare them. It is a direct way of giving the audience more knowledge than either character has.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Add a shot inside the scene (day 61) | Insert (F9) makes room for it | Manufacturer |
| Write over a shot (day 61) | Overwrite (F10) | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Duplicate the scene twice: scene_suspense and scene_surprise.
2. In scene_suspense place the revealing detail near the start. In scene_surprise move it to the end.

Not verified: craft habits

- Show both versions to someone who does not know the story and ask what they expected.

Looked for, not verified

- How often each approach should be used: this is a choice of the author, and I found no rule.

#### 3. Practice

Take one scene of your short with a piece of information the viewer can learn early or late. Cut both versions and export both.

Done when: another person describes a different experience for the two versions.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What is the only difference between suspense and surprise in Hitchcock's example?
- Which version suits your scene, and what should the viewer know?
- How would you use the Kuleshov effect to change the reading of one close-up?

#### Sources for this day

- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Flashcards

- Kuleshov: where is the meaning? → In the juxtaposition of shots.
- Audience knows about the bomb? → Suspense.
- Cross-cutting? → Cutting back and forth between two or more narratives.

### Giorno 185: Fine cut

#### Where you are

The structure holds. Now you work on the joins: what happens in the few frames around each cut. You have all the tools for this. Today's skill is choosing the right one for each problem.

#### 1. Theory, and why

**Recall: what a cut should serve (day 3)**

> Summary: Murch's weights: emotion 51%, story 23%, rhythm 10%, eye-trace 7%, two-dimensional plane 5%, three-dimensional space 4%. When something must be sacrificed, give up from the bottom. (Walter Murch, Rule of Six (University of Texas course page summarising the book))

In plain words: You met this on day 3. In the fine cut it settles real arguments: you will find two takes where one has perfect continuity and the other a true expression. In Murch's theory you take the expression.

**Invisible editing**

> “The last thing most editors want to do is draw attention to the editing itself.” (R. Sharman, Moving Pictures: An Introduction to Cinema, Editing)

In plain words: This is the goal of continuity editing. When you do want the cut to be felt, as in montage, do it on purpose.

**Name the problem, then take the tool**

> “Often called J-cuts and L-cuts (for the shape of the edited tracks), these edits are most commonly used in dialogue scenes” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Slip is “Slipping a clip so that you shift the range without changing the clip's duration or position in the timeline” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Picture and sound change together and the join feels like a step: J or L cut (day 19). A shot runs too long: Ripple (day 20). The cut comes early or late but the scene length is right: Roll (day 20). The timing is right but you want another moment of the take: Slip (day 21). The shot should move between its neighbours: Slide (day 21). The tool below asks you the same questions.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Trim edit mode (day 20) | T | Manufacturer |
| J or L cut (day 19) | Linked Selection off, then move only the audio edit | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. First pass, performance: choose the best moment in each shot.
2. Second pass, continuity: look at position, movement and eyes across each cut.
3. Third pass, sound: listen to every join with your eyes closed.

Not verified: craft habits

- One pass for each problem.
- Stop when the changes make the film different but not better.

#### 3. Practice

Do a fine cut of one scene in three passes. Use a J or L cut and a slip where they help, and write what each change improved.

Done when: you can watch the scene without noticing a join that you did not intend.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- When would you accept a continuity error?
- The timing is right but the gesture is wrong: which trim do you use?
- Which join in your film did you change first, and why?

#### Sources for this day

- Walter Murch, Rule of Six (University of Texas course page summarising the book)
- R. Sharman, Moving Pictures: An Introduction to Cinema, Editing
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Flashcards

- What should the viewer not notice? → The editing itself.
- Right timing, wrong moment: which trim? → Slip (day 21).
- Cut early or late, scene length right: which trim? → Roll (day 20).

### Giorno 186: Picture lock of the short

#### Where you are

On day 78 you locked your two minute story. Today you do the same with the short film. What is different is what follows: next week you conform, grade, mix and deliver it.

#### 1. Theory, and why

**Recall: lock the picture (day 78)**

> Summary: The picture is “locked”, which “means that no more editorial changes can be made.” (Frame.io workflow guide, editing stages)

In plain words: Run the three passes of day 78 without shortcuts: as a viewer, with the sound off, then the technical check. Then decide. From here the length and the order of the film are fixed.

**Hand the film to next week**

> Summary: Color, sound and finishing start from the locked picture; changes after that can “cause all sorts of issues (and extra costs).” (Frame.io workflow guide, editing stages)

> “Exporting creates only a DRP (DaVinci Resolve Project) format file, which contains only the project metadata.” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

> Archiving creates “a folder with the DRA extension that includes a DRP file for the project,” (Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17)

In plain words: Day 187 starts from an exported timeline and a reference file, the picture you compare against. Prepare both today, as you did on day 78, and archive the project as on day 44. If something goes wrong in color or sound, you return to a known point.

#### 2. Documented commands

| To do this | Command or effect | Source |
| --- | --- | --- |
| Locked version (day 78) | Duplicate the timeline and name it short_LOCK_v01 | Manufacturer |
| Project file only (day 44) | Export Project (.drp) | Manufacturer |
| Project with media (day 44) | Project archive (.dra) | Manufacturer |

Not verified: step by step

These steps were not checked against a manual. If a button is not where described, send me a screenshot.

1. Do the three passes of day 78.
2. Duplicate the best timeline and name it short_LOCK_v01.
3. Export the timeline and a reference file as on day 78, then archive the project.

Not verified: craft habits

- Sleep on it before locking.
- After the lock, write changes you still want in a list instead of making them.

Looked for, not verified

- Specific checklists used by professional facilities before handing off a locked picture: not read.

#### 3. Practice

Assignment. Deliver short_LOCK_v01 as an MP4 and send screenshots of the timeline and your version notes in chat.

Done when: you have one locked timeline, one reference file and one project archive.

#### Explain it in your own words

Answer without looking back, then send your answers in chat.

- What would you have to redo if you cut the picture after grading and mixing?
- What does a .drp not contain?
- What do you compare the conform against on day 187?

#### Sources for this day

- Frame.io workflow guide, editing stages
- Blackmagic Design, The Beginner's Guide to DaVinci Resolve 17

#### Flashcards

- Picture lock means? → No more editorial changes.
- What follows the lock of the short? → Conform, grade, mix and delivery.
- A .drp contains? → Only project metadata.
