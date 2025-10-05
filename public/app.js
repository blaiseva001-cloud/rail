// Interactive Spotify Clone App.js — Enhanced UI & Features
const TRACKS = [
{ id: 't1', title: 'Sample Track 1', artist: 'Demo Artist', src: '/assets/sample-track.mp3', art: '/assets/icons/logo.png' },
{ id: 't2', title: 'Sample Track 2', artist: 'Demo Artist', src: '/assets/sample-track.mp3', art: '/assets/icons/logo.png' }
];

const tracksEl = document.getElementById('tracks');
const playerTitle = document.getElementById('player-title');
const playerArt = document.getElementById('player-art');
const playBtn = document.getElementById('play');

let audio = new Audio();
let current = null;
let isPlaying = false;

// Render track cards dynamically with hover and click interactions
function render(){
const container = document.createElement('div');
container.className = 'track-list';
TRACKS.forEach(t => {
const el = document.createElement('div');
el.className = 'track';
el.innerHTML = `       <img src="${t.art}" alt="art" loading="lazy">       <div class="title">${t.title}</div>       <div class="artist">${t.artist}</div>       <button class="btn" data-id="${t.id}">Play</button>
    `;
container.appendChild(el);
});
tracksEl.appendChild(container);
}

// Play selected track
tracksEl.addEventListener('click', (e) => {
const btn = e.target.closest('button[data-id]');
if (!btn) return;
const id = btn.dataset.id;
const track = TRACKS.find(x => x.id === id);
playTrack(track);
});

// Main play/pause button
playBtn.addEventListener('click', () => {
if (!current) return;
togglePlay();
});

function playTrack(track){
if (!track) return;
if (current && current.id === track.id && isPlaying) return;

audio.src = track.src;
audio.preload = 'auto';
audio.play().then(()=>{
isPlaying = true;
current = track;
playerTitle.textContent = `${track.title} — ${track.artist}`;
playerArt.src = track.art;
playBtn.textContent = 'Pause';
highlightCurrentTrack(track.id);
}).catch(()=>{});
}

function togglePlay(){
if (!audio.src) return;
if (isPlaying){
audio.pause();
isPlaying = false;
playBtn.textContent = 'Play';
} else {
audio.play();
isPlaying = true;
playBtn.textContent = 'Pause';
}
}

// Highlight the currently playing track
function highlightCurrentTrack(id){
document.querySelectorAll('.track').forEach(el=>{
el.style.border = el.querySelector('button').dataset.id === id ? '2px solid var(--accent)' : 'none';
});
}

// Keyboard accessibility: Space to play/pause
window.addEventListener('keydown', (e)=>{
if(e.code==='Space'){e.preventDefault();togglePlay();}
});

render();
