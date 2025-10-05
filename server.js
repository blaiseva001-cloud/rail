import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Load data from JSON file
let MUSIC_DATA;
try {
    const data = await fs.readFile('./data/songs.json', 'utf8');
    MUSIC_DATA = JSON.parse(data);
} catch (error) {
    console.error('Error loading songs data:', error);
    process.exit(1);
}

// API Routes
app.get('/api/songs', (req, res) => {
    const { search, genre } = req.query;
    let filteredSongs = MUSIC_DATA.songs;

    if (search) {
        filteredSongs = filteredSongs.filter(song =>
            song.title.toLowerCase().includes(search.toLowerCase()) ||
            song.artist.toLowerCase().includes(search.toLowerCase()) ||
            song.album.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (genre) {
        filteredSongs = filteredSongs.filter(song => song.genre === genre);
    }

    res.json(filteredSongs);
});

app.get('/api/songs/:id', (req, res) => {
    const song = MUSIC_DATA.songs.find(s => s.id === parseInt(req.params.id));
    if (!song) {
        return res.status(404).json({ error: 'Song not found' });
    }
    res.json(song);
});

app.get('/api/playlists', (req, res) => {
    res.json(MUSIC_DATA.playlists);
});

app.get('/api/playlists/:id', (req, res) => {
    const playlist = MUSIC_DATA.playlists.find(p => p.id === parseInt(req.params.id));
    if (!playlist) {
        return res.status(404).json({ error: 'Playlist not found' });
    }
    
    // Get full song details for the playlist
    const playlistSongs = playlist.songs.map(songId => 
        MUSIC_DATA.songs.find(song => song.id === songId)
    ).filter(song => song !== undefined);
    
    res.json({
        ...playlist,
        songs: playlistSongs
    });
});

app.get('/api/genres', (req, res) => {
    res.json(MUSIC_DATA.genres);
});

app.get('/api/placeholder/:width/:height', (req, res) => {
    const { width, height } = req.params;
    res.redirect(`https://picsum.photos/${width}/${height}?random=${Math.random()}`);
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🎵 Spotify Clone running on http://localhost:${PORT}`);
    console.log(`📊 Loaded ${MUSIC_DATA.songs.length} songs and ${MUSIC_DATA.playlists.length} playlists`);
});