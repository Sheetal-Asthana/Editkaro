// Sample dataset of videos (you can replace thumbnails and videoUrl with real assets)
const data = [
{ id:1, title:'Short: Viral Reel', category:'short', tags:['short','reel'], thumb:'https://picsum.photos/id/23/200/200', videoUrl:'https://www.youtube.com/embed/5O0YDHiosD0' },
{ id:2, title:'Long: Documentary Teaser', category:'long', tags:['doc','long'], thumb:'https://picsum.photos/id/22/200/200', videoUrl:'https://www.youtube.com/embed/M7lc1UVf-VE' },
{ id:3, title:'Gaming Montage', category:'gaming', tags:['gaming','montage'], thumb:'https://picsum.photos/id/3/200/200', videoUrl:'https://www.youtube.com/embed/tgbNymZ7vqY' },
{ id:4, title:'Football Edit', category:'football', tags:['football','sports'], thumb:'https://picsum.photos/id/89/200/200', videoUrl:'https://www.youtube.com/embed/sBws8MSXN7A' },
{ id:5, title:'eCommerce Ad - Fashion', category:'ecommerce', tags:['ad','ecommerce'], thumb:'https://picsum.photos/id/64/200/200', videoUrl:'https://www.youtube.com/embed/ysz5S6PUM-U' },
{ id:6, title:'Color Grade Demo', category:'grading', tags:['grading','color'], thumb:'https://picsum.photos/id/47/200/200', videoUrl:'https://www.youtube.com/embed/ScMzIvxBSi4' },
{ id:7, title:'Anime Short Clip', category:'anime', tags:['anime','short'], thumb:'https://picsum.photos/id/56/200/200', videoUrl:'https://www.youtube.com/embed/aqz-KE-bpKQ' },
{ id:8, title:'Ad: Product Launch', category:'ads', tags:['ads','promo'], thumb:'https://picsum.photos/id/63/200/200', videoUrl:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
{ id:9, title:'Documentary Clip', category:'doc', tags:['doc','film'], thumb:'https://picsum.photos/id/45/200/200', videoUrl:'https://www.youtube.com/embed/2vjPBrBU-TM' }
];

const gallery = document.getElementById('gallery');
const filters = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const lightbox = document.getElementById('lightbox');
const lightboxBody = document.getElementById('lightboxBody');
const lightboxMeta = document.getElementById('lightboxMeta');
const closeLightbox = document.getElementById('closeLightbox');

// Render cards
function render(items){
gallery.innerHTML = '';
if(items.length === 0){
gallery.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#475569">No results found.</p>';
return;
}
items.forEach(item => {
const card = document.createElement('article');
card.className = 'card';
card.setAttribute('data-category', item.category);


card.innerHTML = `
<img class="thumb" src="${item.thumb}" alt="${item.title}" />
<h3>${item.title}</h3>
<div class="meta-row"><span>${item.category}</span><strong>${item.id}</strong></div>
<div class="tags">${item.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}</div>
<button data-id="${item.id}">Preview</button>
`;

// Preview click -> open lightbox
card.querySelector('button').addEventListener('click', () => openLightbox(item));


gallery.appendChild(card);
});
}


// Open lightbox with YouTube iframe (safe embed)
function openLightbox(item){
lightboxBody.innerHTML = `<iframe src="${item.videoUrl}?autoplay=1&rel=0" frameborder="0" allowfullscreen allow="autoplay; encrypted-media"></iframe>`;
lightboxMeta.innerHTML = `<h3>${item.title}</h3><p>Category: ${item.category} • Tags: ${item.tags.join(', ')}</p>`;
lightbox.classList.add('show');
lightbox.setAttribute('aria-hidden','false');
}


closeLightbox.addEventListener('click', closeLB);
lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLB(); });
function closeLB(){ lightbox.classList.remove('show'); lightboxBody.innerHTML=''; lightbox.setAttribute('aria-hidden','true'); }


// Filtering
filters.forEach(btn => btn.addEventListener('click', ()=>{
filters.forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
const filter = btn.dataset.filter;
applyFilters();
}));


// Search
searchInput.addEventListener('input', ()=> applyFilters());


function applyFilters(){
const active = document.querySelector('.filter-btn.active').dataset.filter;
const q = searchInput.value.trim().toLowerCase();


let result = data.filter(item => {
const matchCategory = active === 'all' ? true : item.category === active;
const matchQuery = q === '' ? true : (item.title.toLowerCase().includes(q) || item.tags.join(' ').toLowerCase().includes(q));
return matchCategory && matchQuery;
});


render(result);
}


// Initial render
render(data);