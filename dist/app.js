// Four independent constellations. Satellites belong to exactly one project.
const projectClusters=[
  {id:'ml',children:['m1','m2','m3','m4'],satellites:[[24,16],[84,30],[16,70],[73,84]]},
  {id:'bmw',children:['b1','b2','b3','b4'],satellites:[[16,30],[73,17],[28,83],[84,69]]},
  {id:'it',children:['f1','f2','f3','f4'],satellites:[[24,17],[84,29],[16,72],[74,83]]},
  {id:'gt',children:['a1','a2','a3','a4'],satellites:[[18,24],[77,17],[23,83],[84,69]]}
];
const data=projectClusters.flatMap((cluster,index)=>[
  {id:cluster.id,n:String(index+1).padStart(2,'0'),s:180,cluster:index,main:true},
  ...cluster.children.map((id,slot)=>({id,n:String.fromCharCode(65+index)+(slot+1),s:96,cluster:index,slot,parent:cluster.id}))
]);
const pairs=projectClusters.flatMap(cluster=>cluster.children.map(id=>[cluster.id,id]));
const byId=Object.fromEntries(data.map(n=>[n.id,n]));
for (const node of data) Object.assign(node, portfolioContent.projects[node.id]);
for (const element of document.querySelectorAll('[data-content]')) {
  const [section,key]=element.dataset.content.split('.');
  element.textContent=portfolioContent[section][key];
}
for (const text of portfolioContent.about.skills) {
  const tag=document.createElement('span'); tag.textContent=text; document.querySelector('#skills').append(tag);
}
portfolioContent.interests.forEach((item,index)=>{
  const row=document.createElement('button'),number=document.createElement('span'),heading=document.createElement('strong'),paragraph=document.createElement('small');
  row.className='orb interest-orb';row.type='button';
  number.className='row-no';number.textContent=String(index+1).padStart(2,'0');heading.textContent=item.title;paragraph.textContent=item.description;
  row.append(number,heading,paragraph);document.querySelector('#interest-rows').append(row);
  row.addEventListener('click',()=>{
    renderInterestDetail(item);
    if(!dialog.open)dialog.showModal();
    runTerminal('./open_interest --slot '+(index+1),['Loading interest notes','View ready']);
  });
});
const root=document.querySelector('#nodes'),svg=document.querySelector('#links'),term=document.querySelector('#term'),dialog=document.querySelector('#detail');let selected=null;
const ns='http://www.w3.org/2000/svg';
function positions(){
  const stage=document.querySelector('#stage');
  const columns=stage.clientWidth>=800?2:1;
  const rows=Math.ceil(projectClusters.length/columns);
  stage.style.height=(rows*(columns===2?500:420))+'px';
  // Stable, project-specific offsets keep the map organic across redraws.
  return data.map(node=>{
    const [localX,localY]=node.main?[50,50]:projectClusters[node.cluster].satellites[node.slot];
    return {...node,x:((node.cluster%columns)*100+localX)/columns,y:(Math.floor(node.cluster/columns)*100+localY)/rows};
  });
}
function draw(){const layout=positions(),lookup=Object.fromEntries(layout.map(n=>[n.id,n]));svg.replaceChildren();layout.forEach((n,i)=>{const b=root.children[i];b.style.setProperty('--x',n.x+'%');b.style.setProperty('--y',n.y+'%');b.classList.toggle('active',selected===n.id);b.setAttribute('aria-pressed',String(selected===n.id));});pairs.forEach(([a,b],index)=>{const x=lookup[a],y=lookup[b],d=`M ${x.x*10} ${x.y*6.5} L ${y.x*10} ${y.y*6.5}`,active=selected===a||selected===b;const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('class',active?'active-line':'base-line');p.setAttribute('fill','none');svg.append(p);if(active&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const dot=document.createElementNS(ns,'circle');dot.setAttribute('r','2.5');dot.setAttribute('fill','#edf1f7');const motion=document.createElementNS(ns,'animateMotion');motion.setAttribute('dur','2.8s');motion.setAttribute('begin',`${index*.13}s`);motion.setAttribute('repeatCount','indefinite');motion.setAttribute('path',selected===b?`M ${y.x*10} ${y.y*6.5} L ${x.x*10} ${x.y*6.5}`:d);dot.append(motion);svg.append(dot);}});}
function select(id){
  selected=id;const n=byId[id];draw();
  document.querySelector('#info-title').textContent=n.name;
  document.querySelector('#info-desc').textContent=n.description;
  document.querySelector('#tech').textContent=n.tech;
  document.querySelector('#state').textContent='NODE '+n.n+' ACTIVE';
  document.querySelector('#open-project').hidden=false;
  runTerminal('./explore --node '+id,['Node '+n.n+' selected','Routing connected signals','Project slot ready']);
}
function openDetail(id){
  if(!byId[id])return;
  select(id);const index=data.findIndex(node=>node.id===id);
  renderProjectDetail(byId[id],{
    index,total:data.length,
    previous:()=>openDetail(data[(index-1+data.length)%data.length].id),
    next:()=>openDetail(data[(index+1)%data.length].id)
  });
  if(!dialog.open)dialog.showModal();
  runTerminal('./open_project --id '+id,['Loading project view','Loading image slots','View ready']);
}
data.forEach(n=>{const b=document.createElement('button');b.className='node '+(n.main?'project-hub':'satellite');b.dataset.nodeId=n.id;if(n.parent)b.dataset.parent=n.parent;b.style.setProperty('--s',n.main?'clamp(136px, 16vw, 180px)':'clamp(84px, 9vw, 96px)');b.setAttribute('aria-label','Open '+(n.title||n.name));b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-pressed','false');const num=document.createElement('span'),name=document.createElement('strong');num.className='number';num.textContent=n.n;name.textContent=n.name;b.append(num,name);if(n.sub){const sub=document.createElement('small');sub.textContent=n.sub;b.append(sub);}b.addEventListener('click',()=>openDetail(n.id));root.append(b);});
document.querySelector('#open-project').addEventListener('click',()=>openDetail(selected));document.querySelector('#close-detail').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>runTerminal('./close_project',['Project view closed','Returning to world map']));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const navLinks=[...document.querySelectorAll('nav a')];
const sectionElements=['home','about','projects','interests'].map(id=>document.getElementById(id));
let navigationFrame=0;
function updateNavigation(){
  navigationFrame=0;let current=sectionElements[0].id;
  for(const section of sectionElements)if(section.getBoundingClientRect().top<=innerHeight*.3)current=section.id;
  navLinks.forEach(anchor=>anchor.classList.toggle('current',anchor.hash==='#'+current));
}
addEventListener('scroll',()=>{if(!navigationFrame)navigationFrame=requestAnimationFrame(updateNavigation);},{passive:true});
updateNavigation();
// New actions cancel the previous sequence so rapid clicks never interleave commands.
let terminalRun=0,terminalTimer;
function runTerminal(command,lines){
  const run=++terminalRun;clearTimeout(terminalTimer);
  const state=document.querySelector('#terminal-state');
  term.replaceChildren();term.classList.add('running');state.textContent='RUNNING';
  const cmd=document.createElement('b');term.append(cmd);
  const output='msan@portfolio:~$ '+command;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let char=0,row=0;
  const schedule=(fn,ms)=>{terminalTimer=setTimeout(()=>{if(run===terminalRun)fn();},ms);};
  function finish(){term.classList.remove('running');state.textContent='READY';term.append(document.createTextNode('\nmsan@portfolio:~$ '));term.scrollTop=term.scrollHeight;}
  function nextLine(){if(row>=lines.length){finish();return;}const line=document.createElement('span');line.className='terminal-result';line.textContent='\n[ OK ] '+lines[row++];term.append(line);term.scrollTop=term.scrollHeight;schedule(nextLine,220);}
  function type(){cmd.textContent=output.slice(0,++char);term.scrollTop=term.scrollHeight;if(char<output.length)schedule(type,16);else schedule(nextLine,180);}
  if(reduced){cmd.textContent=output;lines.forEach(text=>{const line=document.createElement('span');line.className='terminal-result';line.textContent='\n[ OK ] '+text;term.append(line);});finish();return;}
  type();
}
for(const anchor of document.querySelectorAll('a[href^="#"]'))anchor.addEventListener('click',()=>runTerminal('./navigate --section '+anchor.hash.slice(1),['Resolving section','Navigation complete']));
addEventListener('resize',draw);draw();
const menuToggle=document.querySelector('#menu-toggle'),header=document.querySelector('#site-header');
function setMenu(open,restoreFocus=false){
  header.classList.toggle('is-open',open);header.inert=!open;header.setAttribute('aria-hidden',String(!open));
  menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  document.querySelector('#menu-icon').textContent=open?'×':'☰';
  menuToggle.querySelector('small').textContent=open?'CLOSE':'MENU';
  if(restoreFocus)menuToggle.focus();
}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';setMenu(open);runTerminal(open?'./show_navigation':'./hide_navigation',['Navigation '+(open?'opened':'hidden')]);});
for(const link of navLinks)link.addEventListener('click',()=>setMenu(false,true));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true')setMenu(false,true);});
document.addEventListener('click',event=>{if(menuToggle.getAttribute('aria-expanded')==='true'&&!header.contains(event.target)&&!menuToggle.contains(event.target))setMenu(false);});
runTerminal('./load_world',['Loading map interface','Connecting project nodes','Interface ready']);

for(const control of document.querySelectorAll('.node,.orb,.pill,nav a,#open-project,footer>a')){
  const radiation=document.createElement('span');radiation.className='hover-radiation';radiation.setAttribute('aria-hidden','true');control.append(radiation);
}

for(const control of document.querySelectorAll('.node,nav a')){
  const orbit=document.createElement('span');orbit.className='selection-orbit';orbit.setAttribute('aria-hidden','true');control.append(orbit);
}
// Animate one heading at a time, including headings in an open project dialog.
const headingMotion=matchMedia('(prefers-reduced-motion: reduce)');
let lastHeading=null,activeHeading=null,headingTimer;
function nextHeading(){
  clearTimeout(headingTimer);
  activeHeading?.classList.remove('heading-sweep');activeHeading=null;
  if(document.hidden||headingMotion.matches)return;
  const headingScope=document.querySelector('#image-viewer[open]')||document.querySelector('#detail[open]')||document;
  const headings=[...headingScope.querySelectorAll('h1,h2,h3')].filter(el=>el.textContent.trim()&&el.getClientRects().length&&!el.closest('[inert]'));
  if(!headings.length)return;
  const index=(headings.indexOf(lastHeading)+1)%headings.length;
  activeHeading=headings[index];lastHeading=activeHeading;activeHeading.classList.add('heading-sweep');
  headingTimer=setTimeout(()=>{activeHeading?.classList.remove('heading-sweep');activeHeading=null;headingTimer=setTimeout(nextHeading,index===headings.length-1?1800:120);},6400);
}
document.addEventListener('visibilitychange',nextHeading);headingMotion.addEventListener('change',nextHeading);nextHeading();
