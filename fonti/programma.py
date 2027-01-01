# THE FIXED PROGRAMME. Single source of truth for day titles.
# Run:  python3 fonti/programma.py        (checks coverage, writes PROGRAMMA.md and js/plan.js)
# Codes (see fonti/indici.tsv): B Beginner's Guide 18, C Colorist Guide 20, F Fairlight Audio Guide 17,
# V Visual Effects Guide 20, E Editor's Guide 20 topics, R Reference Manual 18 chapter.
# "F5" = whole lesson, "F3.2-5" = sections, "R93-122" = chapters.
import re,sys,json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

GIRI=[(1,2,'Round 1 · 30-second video','--g1'),(3,8,'Round 2 · One-minute video','--g2'),(9,25,'Round 3 · Two-minute story','--g3'),(26,32,'Round 4 · Compositing and complete short film','--g4')]
MONTHS=[(1,4),(5,8),(9,13),(14,18),(19,23),(24,28),(29,32)]

# week: (goal, tools, practice, [six days "title :: codes"]).  Weeks 1-10 are written; their P text stays in js/plan.js.
NEW={
11:('Put a clip on a timeline in every way Resolve offers','Edit types, three and four point editing, track controls, markers, relinking','Re-edit one scene using every edit type',[
 'Insert, overwrite, append and place on top :: R36 B1.3 B1.10',
 'Replace, fit to fill, three and four point editing :: R39 B2.5',
 'Track controls: targeting, locks, linked selection, snapping :: R34 R38',
 'Markers, match frame and the Edit Index :: R40 F1.3',
 'Relinking, clip attributes and scene detection :: B1.1 R20 R22 R23 C7.1',
 'Re-edit one scene using every edit type :: ']),
12:('Change how a picture looks and moves on the Edit page','Transitions, Inspector, compositing, speed, keyframes, effects','A sequence that uses each effect once, for a reason',[
 'Transitions :: B2.8 R47',
 'Transform, crop and reframing :: B2.7 R37 R50',
 'Opacity, composite modes and split screen :: R50 V2.1',
 'Retime and speed :: B2.6 R51 E7',
 'Keyframes on the Edit page :: R53',
 'Filters, effects and adjustment clips :: B2.9 R46 R149 E6']),
13:('Organize and finish the cut','Compound clips, timeline versions, titles, Cut page, preferences, keyboard','Picture lock of the two-minute story',[
 'Compound clips and nested timelines :: R42',
 'Timeline versions :: B2.2 R34',
 'Titles, generators and stills :: R48 B2.10',
 'The Cut page in depth and Quick Export :: R29-32',
 'Interface, preferences and keyboard shortcuts :: R2 R4 R16 B6.6 B6.7',
 'Picture lock of the story :: ']),
14:('Cut different kinds of film','Paper edit, coverage, beat markers, crossfades','One short piece in a genre of your choice',[
 'Interviews: selects and paper edit :: E1 E5',
 'Documentary: building with B-roll :: E3',
 'Dramatic scene: coverage and reactions :: E2',
 'Music video: beat markers and sync :: E4',
 'Audio while editing: crossfades, levels, voiceover :: R44 B2.3 E8',
 'A short piece in the genre you choose :: ']),
15:('Control how color is read, transformed and written','Color Space Transform, color management, ACES, data levels','The same clip through three pipelines',[
 'Gamut and gamma :: R9',
 'Color Space Transform :: R9',
 'DaVinci YRGB Color Managed :: B3.9 R9',
 'ACES :: R9',
 'Data levels, color tags and data burn-in :: R9 R12',
 'One clip, three pipelines :: C1.3']),
16:('Correct an image and order the corrections','Automatic tools, curves, serial, parallel and layer nodes, keys','Your node tree, built from scratch',[
 'Automatic color, RGB mixer and channels :: B3.5 B3.10 R127 R144',
 'Curves for primary correction :: B3.11 B3.12 C1.5 R132',
 'Node types, labels and order of operations :: B3.7 B3.8 C5.1 C5.2 R140 R141',
 'Serial, parallel and layer nodes :: C5.3 R142',
 'Keys, outside nodes and external mattes :: B4.2 C5.4 R143',
 'Node tree from scratch :: C6.3']),
17:('Correct one part of the picture','Qualifier, Power Windows, tracker','Separate skin and background',[
 'Qualifier :: B4.6 R134',
 'Power Windows and light shaping :: B4.1 B4.3 C3.1 R135',
 'Window tracking :: B4.8 C7.5 R137',
 'Combining qualifiers and windows :: B4.7',
 'Skin tones and skies :: C3.3 C3.5 R136',
 'Separate skin and background :: ']),
18:('Shape a look and explain it','Hue curves, Color Warper, Resolve FX, HDR palette, LUTs','Two looks with a reasoned choice',[
 'Custom and hue curves :: B4.4 R132',
 'Color Warper and saturation :: B4.5 C3.4 R133',
 'Sharpen, blur and Resolve FX :: B4.9 C3.2 R151-165',
 'Color theory and the HDR palette :: C9.2 R10 R130',
 'LUTs :: B5.5 C7.6 R147',
 'Two looks, with a reasoned choice :: B5.6']),
19:('Make different shots look like one scene and manage grades','Gray card, Shot Match, Gallery, versions, ColorTrace','A consistent scene across all clips',[
 'White balance in Linear with a gray card :: C2.1',
 'Shot Match, Lightbox, flags and filters :: B5.1 C2.2 C2.3 C10.1 R126',
 'Stills, wipe and Gallery :: B5.3 C2.4 C6.4 R138',
 'Versions, copy and append grades, ColorTrace :: B5.2 C6.1 C6.2 C6.5 C6.6 R139',
 'Import and export grades :: B5.4',
 'Consistent correction across all clips :: ']),
20:('Finish the color','Groups, color keyframes, sizing, stabilization, noise, cache, raw','Final grade of the story',[
 'Groups and the timeline level :: C7.2-4 C7.7',
 'Keyframes on the Color page :: C8.2 R145',
 'Sizing and stabilization :: C8.1 R11 R150',
 'Noise reduction, render cache and performance :: C8.3 C8.4 C9.3',
 'Camera Raw and the Photo page :: C9.1 R7 R128',
 'Final grade of the story :: ']),
21:('Edit sound on the Fairlight page','Tracks, sound library, layers, checkerboard editing','Edit the dialogue of your story',[
 'Fairlight interface, tracks and formats :: B7.1-3 F1.1 F1.5 F1.8 F1.10 F3.1 R166 R167',
 'Importing, sound library and trimming :: B7.4 F1.2 F1.4 F1.6 F1.11 F1.12 R168 R171',
 'Clip and track levels :: F1.7 F1.9 F1.13 F1.14',
 'Audio layers, crossfades and multichannel clips :: F3.2-5 F4',
 'Dialogue editing: checkerboard and normalization :: F5',
 'The dialogue of your story :: ']),
22:('Repair the voice and control its dynamics','Edit selection tool, Fairlight FX, compressor, gate, limiter, de-esser','A clean and even dialogue',[
 'Plosives, clicks and room tone :: F6 F7.6',
 'Repair with Fairlight FX :: B7.6 F7.1 F7.2 F7.4 F7.5 F7.8 R176 R177',
 'Compressor :: F11.2',
 'Gate, expander, limiter and de-esser :: F7.3',
 'EQ carving and track presets :: F11.1 F11.3 F11.5',
 'Clean and even dialogue :: ']),
23:('Build the sound world of a scene','Recording, ADR, effects, Foley, time based effects','Complete sound design',[
 'Recording voiceover :: F2.1 F2.3-6 F2.10 F2.11 R169',
 'ADR :: F2.2 F2.7-9 R170',
 'Effects and ambiences, synced to picture :: B7.5 F8.1 F8.3 F8.4',
 'Foley and creating sound effects :: F8.8 F9',
 'Reverb, delay, chorus and time stretch :: F7.7 F8.2 F8.5-7',
 'Complete sound design :: ']),
24:('Mix the soundtrack','Meters, panning, buses, automation, stems','Final mix of the story',[
 'Monitoring levels, meters and signal flow :: F10.1 F10.2 R178 R179',
 'Balance, track linking, groups and panning :: F10.3-8 R175',
 'Buses and sends :: F12 R173',
 'Automation and ducking :: F11.4 F13 R174',
 'Loudness, bounce and stems :: F14.1-3 R185',
 'Final mix of the story :: B7.7']),
25:('Deliver correctly and keep the project safe','Deliver page, render queue, subtitles, media management','Complete two-minute story, delivered',[
 'Deliver page and render settings :: B9.1 C10.3 C10.4 C10.6 R186 R187',
 'Final subtitles :: R52',
 'Individual clips and delivering the mix :: B9.4 F14.4-6 E9',
 'Quality control, client review and cinema formats :: C10.2 C10.5 R188',
 'Media management: consolidate, copy, archive :: B9.5 B9.6 R45',
 'Complete two-minute story :: ']),
26:('Understand compositing with nodes','Fusion page, Merge, masks, keyframes, splines','A first composite of your own',[
 'The Fusion page and node flow :: B8.1 V1.1 V1.2 V1.4 R63-65 R67 R69 R70',
 'Merging, effects and image channels :: B8.2 B8.5 V1.3 R78 R79 R84',
 'Masks and rotoscoping :: B8.3 V1.5 V2.3 R80',
 'Keyframes, splines and motion paths :: V1.7 V7 R71-73',
 'Color in Fusion and returning to the timeline :: B8.4 B8.6 V1.6 V1.8 V1.9 R75-77',
 'A first composite of your own :: ']),
27:('Titles, tracking, paint and cloning','Text+, Tracker, Planar Tracker, Paint, stabilizer','Clean shots and a double of yourself',[
 'Titles with Text+ :: V6',
 'Tracking in Fusion :: V2.2 V2.4 V2.5 R82',
 'Planar tracking: signs and screens :: V4.1 V4.3-6 R83',
 'Paint and cloning, static camera :: V4.2 R81',
 'Cloning with a moving camera :: ',
 'Stabilization and clean shots :: ']),
28:('Place a subject in a new background','Luma key, Delta Keyer, 3D Keyer, mattes','Scenes shot on the black backdrop',[
 'Luma key with a black backdrop :: ',
 'Delta Keyer and the clean plate :: V5.1 V5.2',
 '3D Keyer and Qualifier for keying :: ',
 'Alpha, mattes and the Color page :: V3.6 V5.3 V5.6',
 'Background, sky and color match :: V3.1-5 V3.7-9 V5.4 V5.5',
 'Subject on a new background :: ']),
29:('Plan the short film completely','Script, shot list, breakdown, schedule, tests','Locked pre-production',[
 'Script and story of the short :: ','Shot list, breakdown and schedule :: ','Lighting the scene and the black backdrop :: ','Exposure and sound tests :: ','Rehearsal with camera and phone :: ','Locked pre-production :: ']),
30:('Shoot the short and secure the material','Camera, phone as recorder, backup, ingest','Footage shot, backed up and cataloged',[
 'Shooting: picture :: ','Shooting: sound and pickups :: ','3-2-1 backup :: ','Ingest, sync and metadata :: ','Selects :: ','Footage cataloged :: ']),
31:('Edit the short film','Narrative editing, pacing, versions, picture lock','Picture lock of the short',[
 'Narrative editing :: ','Pacing :: ','Versions of the short :: ','Two versions of a scene :: ','Fine cut :: ','Picture lock of the short :: ']),
32:('Finish, deliver and archive','Conform, grade, mix, delivery, archive','Final short, archived project and open exam',[
 'Conform an XML timeline with an offline reference :: C4 R55-62 R190',
 'Grade of the short :: ','Sound and final loudness :: ','Delivery: 16:9, vertical, XML, EDL, stems :: ',
 'Archive and restore :: C1.1','Final delivery and open exam :: ']),
}

# What weeks 1-10 already teach (checked against the written lessons; sections they only mention are not listed).
DONE={
1:['R1 R3 B1.2 B6.2','R33 B1.3','B1.6 B1.13','B3.1 B3.6 R123 R124','B1.8 B2.4','B9.1 B9.2 R186'],
2:['','R35','B1.5','B3.2','B9.7 C1.2','B1.4'],
3:['B9.8-10 R193','B2.1 B6.1 R6','B6.3 R19','B6.4 B6.5 R18','R17',''],
4:['R44','B1.6 B1.7 R43','B1.12','','',''],
5:['R26-28','B1.9 B1.11','R21','B2.10 R48','R52',''],
6:['B3.3 R125','B3.3','B3.4 C1.4 R129 R131','','C1.6','C2.5'],
7:['','R176','','B7.6 R177','R178',''],
8:['R8','B9.6','','B9.3 R187','',''],
9:['','','','','R19',''],
10:['R41','R41','R43','R42','',''],
}

# Left out on purpose, always with the reason.
EXCLUDED={
 'R5 R49 R148 R181-184':'richiede hardware che non hai (pannelli, Speed Editor, console Fairlight)',
 'R14 R24 R25 R189':'nastro, acquisizione live o scanner per pellicola',
 'R15 R88':'stereoscopia 3D',
 'R54 R66':'collegamento a Fusion Studio o ad altri programmi',
 'R87':'particelle e 3D: restano fuori perché Fusion è solo di utilità (tua scelta)',
 'R93-122':'catalogo dei nodi Fusion: si consulta quando serve un nodo, non è una lezione',
 'R180 F15':'audio immersivo e Dolby Atmos (Studio)',
 'R191 R192 R194 R195 B9.11':'cloud e collaborazione: lavori da solo',
 'R196-198':'integrazioni e programmazione (workflow plug-in, DCTL, protocollo TCP)',
}

def load():
    return dict(l.rstrip('\n').split('\t',1) for l in open('fonti/indici.tsv'))
def expand(s,inv):
    out=[]
    for tok in s.split():
        m=re.fullmatch(r'([BCFVER])(\d+)(?:\.(\d+))?(?:-(\d+))?',tok)
        assert m,tok
        p,a,b,c=m.groups()
        if b and c: codes=[f'{p}{a}.{i}' for i in range(int(b),int(c)+1)]
        elif c: codes=[f'{p}{i}' for i in range(int(a),int(c)+1)]
        elif b: codes=[tok]
        else: codes=([tok] if tok in inv else [])+[k for k in inv if k.startswith(tok+'.')] or [tok]
        for k in codes:
            if k in inv: out.append(k)
            elif p!='R': sys.exit('unknown code '+k)
    return out

def main():
    inv=load()
    plan=open('js/plan.js').read()
    W=re.search(r'const W=\[\n(.*?)\n\]\.map',plan,re.S).group(1)
    old=[l.strip().rstrip(',').strip("'").split('|') for l in W.split('\n')]
    used={}
    weeks={}
    for w in range(1,11):
        weeks[w]=[(old[w-1][d],DONE[w][d]) for d in range(6)]
    for w,(g,t,p,days) in NEW.items():
        assert len(days)==6,w
        weeks[w]=[tuple(x.strip() for x in d.split('::')) for d in days]
    for w in sorted(weeks):
        for d,(title,codes) in enumerate(weeks[w],1):
            for k in expand(codes,inv): used.setdefault(k,[]).append((w-1)*6+d)
    exc={}
    for s,why in EXCLUDED.items():
        for k in expand(s,inv): exc[k]=why
    # a lesson heading counts as covered when all its sections are
    def covered(k):
        if k in used or k in exc: return True
        kids=[x for x in inv if x.startswith(k+'.')]
        return bool(kids) and all(x in used or x in exc for x in kids)
    missing=[k for k in inv if not covered(k)]
    print('items',len(inv),'assigned',len(used),'excluded',len(exc),'MISSING',len(missing))
    for k in missing: print(' ',k,inv[k])
    # PROGRAMMA.md
    md=['# PROGRAMMA DEL CORSO (schema fisso)','',
     'Generato da `fonti/programma.py`: è l’unica fonte dei titoli dei giorni. Non si modifica a mano.','',
     'Base: i libri di formazione ufficiali Blackmagic (Beginner’s 18, Colorist 20, Fairlight 17, Visual Effects 20, argomenti dell’Editor’s Guide 20) e tutti i capitoli del Reference Manual 18.',
     'Indice dei codici: `fonti/indici.tsv`. B = Beginner’s, C = Colorist, F = Fairlight, V = Visual Effects, E = Editor’s, R = capitolo del manuale.','',
     f'**{len(weeks)} settimane, {len(weeks)*6} giorni.** Settimane 1–13 scritte.','',
     'Limiti noti: l’indice dell’Editor’s Guide non è scaricabile, quindi per il montaggio valgono i suoi argomenti dichiarati e i capitoli R33–R54. Il Colorist Guide è indicizzato per lezione e argomento, non per singolo paragrafo. Le versioni dei libri non sono tutte la 20: nelle lezioni le differenze vanno segnalate.','']
    for w in sorted(weeks):
        for a,b,title,_ in GIRI:
            if w==a: md+=['## '+title,'']
        md+=[f'### Settimana {w}'+(' (scritta)' if w<=13 else ''),'','| Giorno | Argomento | Fonti |','|---|---|---|']
        for d,(title,codes) in enumerate(weeks[w],1):
            md.append(f'| {(w-1)*6+d} | {title} | {codes or "applicazione"} |')
        md.append('')
    md+=['## Fuori programma, con il motivo','','| Codici | Motivo |','|---|---|']+[f'| {s} | {why} |' for s,why in EXCLUDED.items()]
    md+=['| Libro Advanced Visual Effects 20 | 3D, particelle, USD: Fusion è solo di utilità (tua scelta) |','']
    open('PROGRAMMA.md','w').write('\n'.join(md))
    # js/plan.js: GIRI, W and P
    q=lambda s:"'"+s.replace('\\','\\\\').replace("'","\\'")+"'"
    plan=re.sub(r'const GIRI=\[.*?\];\n','const GIRI=['+','.join(f'[{a},{b},{q(t)},{q(c)}]' for a,b,t,c in GIRI)+'];\n',plan,count=1)
    newW=',\n'.join(q('|'.join(t for t,_ in weeks[w])) for w in sorted(weeks))
    plan=re.sub(r'const W=\[\n.*?\n\]\.map',lambda m:'const W=[\n'+newW+'\n].map',plan,count=1,flags=re.S)
    m=re.search(r'const P=\[null,\n(.*?)\n\];',plan,re.S)
    keep=m.group(1).split('\n')[:9]  # weeks 2-10: P[w-1] is week w
    keep=[l.rstrip(',') for l in keep]
    newP=',\n'.join(keep+[f'[{q(g)},{q(t)},{q(p)}]' for w,(g,t,p,_) in sorted(NEW.items())])
    plan=plan[:m.start()]+'const P=[null,\n'+newP+'\n];'+plan[m.end():]
    open('js/plan.js','w').write(plan)
    return 1 if missing else 0
if __name__=='__main__': sys.exit(main())
