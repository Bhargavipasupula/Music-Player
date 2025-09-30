// Songs Array
const songs = [
    {
        title: "Song One",
        artist: "Artist One",
        src: "songs/song1.mp3"
    },
    {
        title: "Song Two",
        artist: "Artist Two",
        src: "songs/song2.mp3"
    },
    {
        title: "Song Three",
        artist: "Artist Three",
        src: "songs/song3.mp3"
    }
];

// Select elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volume = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

let currentSongIndex = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    updatePlaylistHighlight();
}

// Play & Pause
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸️";
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶️";
}

playBtn.addEventListener('click', () => {
    isPlaying ? pauseSong() : playSong();
});

// Next & Previous
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(songs[currentSongIndex]);
    playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(songs[currentSongIndex]);
    playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Update Progress
audio.addEventListener('timeupdate', () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100 || 0;
    progress.value = progressPercent;

    // Animate progress bar
    progress.style.backgroundSize = `${progressPercent}% 100%`;

    // Update current time and duration
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    if (seconds < 10) seconds = '0' + seconds;
    currentTimeEl.textContent = `${minutes}:${seconds}`;

    let dMinutes = Math.floor(audio.duration / 60) || 0;
    let dSeconds = Math.floor(audio.duration % 60) || 0;
    if (dSeconds < 10) dSeconds = '0' + dSeconds;
    durationEl.textContent = `${dMinutes}:${dSeconds}`;
});

progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume Control
volume.addEventListener('input', () => {
    audio.volume = volume.value;
});

// Load playlist dynamically
songs.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener('click', () => {
        currentSongIndex = index;
        loadSong(song);
        playSong();
    });
    playlistEl.appendChild(li);
});

// Highlight current song in playlist
function updatePlaylistHighlight() {
    const items = playlistEl.querySelectorAll('li');
    items.forEach((item, index) => {
        item.classList.toggle('active', index === currentSongIndex);
    });
}

// Autoplay next song when current ends
audio.addEventListener('ended', nextSong);

// Initialize first song
loadSong(songs[currentSongIndex]);
