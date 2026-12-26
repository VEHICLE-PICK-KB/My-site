// Presentation-only project windows. All editable material comes from content.js.
const projectDialog=document.querySelector('#detail');
const galleryDialog=document.querySelector('#image-viewer');
let projectImages=[],galleryIndex=0;
function viewElement(tag,className,text){const element=document.createElement(tag);if(className)element.className=className;if(text!==undefined)element.textContent=text;return element;}
function addOrbEffect(control){if(control.querySelector('.hover-radiation'))return;const effect=viewElement('span','hover-radiation');effect.setAttribute('aria-hidden','true');control.append(effect);}
function safeResource(value){
  if(typeof value!=='string'||!value.trim())return '';
  try{const url=new URL(value,location.href);if(['https:','http:'].includes(url.protocol))return url.href;}catch{}
  return '';
}
function imagePlaceholder(index,title){
  const placeholder=viewElement('div','image-placeholder');
  const drawing=viewElement('span','placeholder-landscape');drawing.setAttribute('aria-hidden','true');
  placeholder.append(drawing,viewElement('span','placeholder-image-number','IMAGE '+String(index+1).padStart(2,'0')),viewElement('strong','',title||'Image placeholder'),viewElement('span','placeholder-note','Image currently unavailable'));
  return placeholder;
}
function imageSurface(image,index){
  const surface=viewElement('div','image-surface'),fallback=imagePlaceholder(index,image.title);
  const src=safeResource(image.src);
  if(src){const img=viewElement('img');img.src=src;img.alt=image.alt||image.title||'Project image';img.loading='lazy';img.addEventListener('error',()=>img.replaceWith(fallback),{once:true});surface.append(img);}else surface.append(fallback);
  return surface;
}
function renderProjectDetail(project,navigation){
  projectDialog.classList.remove('interest-detail');
  document.querySelector('#detail-id').textContent='// NODE '+project.n+' / PROJECT EXPLORER';
  document.querySelector('#detail-title').textContent=project.title||project.name;
  document.querySelector('#detail-intro').textContent=project.description;
  document.querySelector('#detail-tags').textContent=project.tech;
  document.querySelector('.project-hero>.micro').textContent=project.eyebrow||'PROJECT';
  const content=document.querySelector('#detail-content');content.replaceChildren();
  // Feature dialogs focus on their notes; galleries belong to the main project.
  projectImages=project.parent?[]:(project.images||[]);
  if(projectImages.length){
    const gallery=viewElement('section','project-gallery');gallery.setAttribute('aria-labelledby','gallery-title');
    const title=viewElement('div','project-section-heading');const heading=viewElement('h3','',project.galleryTitle||'A closer look');heading.id='gallery-title';title.append(heading,viewElement('span','micro',projectImages.length+' '+(projectImages.length===1?'VISUAL':'VISUALS')));gallery.append(title);
    const grid=viewElement('div','gallery-grid');
    projectImages.forEach((image,index)=>{const figure=viewElement('figure','project-figure');if(image.featured)figure.classList.add('featured');const media=imageSurface(image,index);if(image.expandable!==false){const expand=viewElement('button','orb image-expand','↗');expand.type='button';expand.setAttribute('aria-label','Expand '+(image.title||'image '+(index+1)));expand.addEventListener('click',()=>openProjectImage(index));addOrbEffect(expand);media.append(expand);}figure.append(media);if(image.showCaption!==false){const caption=viewElement('figcaption');caption.append(viewElement('strong','',image.title||'Image '+(index+1)));if(image.caption)caption.append(viewElement('span','',image.caption));figure.append(caption);}grid.append(figure);});
    gallery.append(grid);content.append(gallery);
  }
  if(project.sections?.length){const sections=viewElement('div','project-story');project.sections.forEach(([title,text],index)=>{const section=viewElement('section','project-story-section');section.append(viewElement('span','story-index',String(index+1).padStart(2,'0')),viewElement('h3','',title),viewElement('p','',text));sections.append(section);});content.append(sections);}
  if(project.links?.length){const resources=viewElement('section','project-resources');resources.append(viewElement('h3','','Links & resources'));const list=viewElement('div','resource-list');project.links.forEach(link=>{const row=viewElement('div','resource-row');const description=viewElement('div');description.append(viewElement('strong','',link.label),viewElement('p','',link.note||''));const href=/^https?:\/\//i.test((link.href||'').trim())?safeResource(link.href):'';let control;if(href){control=viewElement('a','orb resource-button','↗');control.href=href;control.target='_blank';control.rel='noopener noreferrer';control.setAttribute('aria-label','Open '+link.label);}else{control=viewElement('button','orb resource-button','↗');control.type='button';control.disabled=true;control.setAttribute('aria-label',link.label+' — link not added yet');description.append(viewElement('span','resource-empty','Link not added yet'));}addOrbEffect(control);row.append(description,control);list.append(row);});resources.append(list);content.append(resources);}
  document.querySelector('#project-navigation').hidden=false;
  document.querySelector('#project-position').textContent='NODE '+String(navigation.index+1).padStart(2,'0')+' / '+String(navigation.total).padStart(2,'0');
  document.querySelector('#previous-project').onclick=navigation.previous;
  document.querySelector('#next-project').onclick=navigation.next;
  document.querySelector('.project-scroll').scrollTop=0;
}
function renderInterestDetail(item){
  projectDialog.classList.add('interest-detail');projectImages=[];
  document.querySelector('#detail-id').textContent='// BEYOND THE PROJECTS';
  document.querySelector('.project-hero>.micro').textContent='INTERESTS';
  document.querySelector('#detail-title').textContent=item.title;
  document.querySelector('#detail-intro').textContent=item.intro||item.description;
  document.querySelector('#detail-tags').textContent=item.tech||'';
  const content=document.querySelector('#detail-content');content.replaceChildren();
  const story=viewElement('div','project-story');
  for(const [title,text] of item.sections||[]){const section=viewElement('section','project-story-section');section.append(viewElement('h3','',title),viewElement('p','',text));story.append(section);}
  content.append(story);document.querySelector('#project-navigation').hidden=true;document.querySelector('.project-scroll').scrollTop=0;
}
function renderGalleryImage(){
  const image=projectImages[galleryIndex];if(!image)return;
  document.querySelector('#image-title').textContent=image.title||'Image '+(galleryIndex+1);
  document.querySelector('#image-stage').replaceChildren(imageSurface(image,galleryIndex));
  document.querySelector('#image-caption').textContent=image.caption||'';
  document.querySelector('#image-position').textContent=String(galleryIndex+1).padStart(2,'0')+' / '+String(projectImages.length).padStart(2,'0');
  document.querySelector('#previous-image').disabled=projectImages.length<2;
  document.querySelector('#next-image').disabled=projectImages.length<2;
}
function openProjectImage(index){galleryIndex=index;renderGalleryImage();if(!galleryDialog.open)galleryDialog.showModal();}
function moveGallery(step){if(!projectImages.length)return;galleryIndex=(galleryIndex+step+projectImages.length)%projectImages.length;renderGalleryImage();}
document.querySelector('#close-image').addEventListener('click',()=>galleryDialog.close());
document.querySelector('#previous-image').addEventListener('click',()=>moveGallery(-1));
document.querySelector('#next-image').addEventListener('click',()=>moveGallery(1));
galleryDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();moveGallery(-1);}if(event.key==='ArrowRight'){event.preventDefault();moveGallery(1);}});
galleryDialog.addEventListener('click',event=>{if(event.target!==galleryDialog)return;const r=galleryDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)galleryDialog.close();});
