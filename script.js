const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("song-title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");


const songs = [
  {
    name: "song1",
    title: "Lost Stars",
    artist: "Adam Levine",
    cover: "cover1.jpg"
  },
  {
    name: "song2",
    title: "Shape of You",
    artist: "Ed Sheeran",
    cover: "cover2.jpg"
  },
  {
    name: "song3",
    title: "Someone Like You",
    artist: "Adele",
    cover: "cover3.jpg"
  }
];

let songIndex = 0;


function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = `${song.name}.mp3`;
  cover.src = song.cover;
}


function playSong() {
  audio.play();
  playBtn.textContent = "⏸️";
}


function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶️";
}


let isPlaying = false;
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
  isPlaying = !isPlaying;
});

// Next Song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  isPlaying = true;
}


function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  isPlaying = true;
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update Progress
audio.addEventListener("timeupdate", (e) => {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Update time
  let minutes = Math.floor(currentTime / 60);
  let seconds = Math.floor(currentTime % 60);
  if (seconds < 10) seconds = "0" + seconds;
  currentTimeEl.textContent = `${minutes}:${seconds}`;

  if (duration) {
    let dMin = Math.floor(duration / 60);
    let dSec = Math.floor(duration % 60);
    if (dSec < 10) dSec = "0" + dSec;
    durationEl.textContent = `${dMin}:${dSec}`;
  }
});


progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});


audio.addEventListener("ended", nextSong);


loadSong(songs[songIndex]);
