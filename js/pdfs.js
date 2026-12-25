// PDFs are not stored in the app or the repository: the learner keeps them in the phone's storage.
const PDFS=[
 ['DaVinci_M1_Week1_Notes.pdf','Days 1-6: from import to export'],
 ['DaVinci_M1_Week2_Notes.pdf','Days 7-12: macro study, fast editing, backup'],
 ['DaVinci_M1_Week3_Notes.pdf','Days 13-18: cataloging and template'],
 ['DaVinci_M1_Week4_Notes.pdf','Days 19-24: trims and dialogue'],
 ['DaVinci_M1_Reference_Sheet.pdf','Shortcuts, starting values, problems and fixes'],
 ['DaVinci_W1_Starter_Kit.pdf','Week 1, day by day, with boxes to tick']
];
function bookPage(){return '<h2>PDFs</h2><p class="mute">Saved in your phone\'s storage, not inside the app. Look for these file names in your Files or Downloads folder.</p>'+PDFS.map(p=>'<div class="card"><b>'+p[0]+'</b><br><span class="mute">'+p[1]+'</span></div>').join('')}
function initBook(){}
