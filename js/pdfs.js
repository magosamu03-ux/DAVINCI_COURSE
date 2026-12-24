// PDFs live outside the app and the repository. Add a link in "url" when a file is hosted.
const PDFS=[
 {name:'Month 1 · Lecture notes',url:''},
 {name:'Month 1 · Cheat and reference sheet',url:''}
];
function bookPage(){return '<h2>PDFs</h2><p class="mute">The only course material kept outside the app, one set per module.</p>'+PDFS.map(p=>'<div class="card"><b>'+p.name+'</b><br>'+(p.url?'<a href="'+p.url+'" target="_blank" rel="noopener">Open the PDF</a>':'<span class="mute">Not written yet.</span>')+'</div>').join('')}
function initBook(){}
