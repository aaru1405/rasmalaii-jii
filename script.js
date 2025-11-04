// Wait until the page is ready
document.addEventListener('DOMContentLoaded', function() {
  // find the button and surprise area by their IDs
  const btn = document.getElementById('specialBtn');
  const surprise = document.getElementById('surprise');

  // when the button is clicked, show the surprise area and scroll to it
  btn.addEventListener('click', function() {
    surprise.classList.remove('hidden');          // reveal the hidden message
    surprise.scrollIntoView({ behavior: 'smooth', block: 'center' }); // gentle scroll
  });
});
// Splash screen logic
document.addEventListener('DOMContentLoaded', function() {
  const intro = document.getElementById('intro');
  const main = document.getElementById('main');
  const enterBtn = document.getElementById('enterBtn');

  enterBtn.addEventListener('click', () => {
    // fade the intro and reveal main
    intro.classList.add('fade-out');
    setTimeout(() => {
      intro.style.display = 'none';
      main.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  });
});
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 4) + 's';
  document.querySelector('.hearts-container').appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}
// Start raining hearts when the main section shows
document.getElementById('enterBtn').addEventListener('click', () => {
  setInterval(createHeart, 400);
});
document.getElementById('heartButton').addEventListener('click', () => {
    // --- Music setup ---
  const audio = new Audio('special.mp3.mp3'); // make sure this matches your file name
  audio.volume = 0.7; // set volume (0.0 to 1.0)
  const note = document.getElementById('noteContent');
  note.classList.toggle('hidden');
    audio.currentTime = 0;
    audio.play();

    // stop the song after 25 seconds
    setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
    }, 25000);
  if (!note.classList.contains('hidden')) {
    const img = note.querySelector('.note-image');
    const text = note.querySelector('.note-text');
    setTimeout(() => {
      img.classList.add('show');
      text.classList.add('show');
    }, 100);
  } else {
    const img = note.querySelector('.note-image');
    const text = note.querySelector('.note-text');
    img.classList.remove('show');
    text.classList.remove('show');
  }
});
// Floating hearts with music
document.querySelectorAll('.heart').forEach((heart) => {
  // Random starting position
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 8 + Math.random() * 5 + 's';

  // When clicked, play its sound and show lyric temporarily
  heart.addEventListener('click', () => {
    const audioFile = heart.getAttribute('data-audio');
    const lyric = heart.getAttribute('data-lyric');

    // Play audio
    const audio = new Audio(audioFile);
    audio.play();

    // Show lyric text for 3 seconds
    const lyricElem = document.createElement('div');
    lyricElem.textContent = lyric;
    lyricElem.classList.add('floating-lyric');
    document.body.appendChild(lyricElem);
    setTimeout(() => lyricElem.remove(), 3000);
  });
});

// 🎵 Special Note Section
const lyricsNote = document.createElement('div');
lyricsNote.classList.add('lyrics-note', 'hidden');
lyricsNote.innerHTML = `
  <h2>💌 Special Notes</h2>
  <p class="lyric-line" data-audio="rab.mp3">"JISKO SAARE RAB KEHTE HAI TERE ANDAR DEKHA HAI"</p>
  <p class="lyric-line" data-audio="haseen.mp3">"TU HASEEN TERA NAAM HASEEN HAI"</p>
  <p class="lyric-line" data-audio="ladki.mp3">"EK LADKI KO DEKHA TOH AISA LAGA"</p>
  <p class="lyric-line" data-audio="prem.mp3">"TUM PREM HO TUM PREET HO"</p>
`;
document.body.appendChild(lyricsNote);

// 🩷 Button to show/hide the lyric note
const noteButton = document.createElement('button');
noteButton.classList.add('lyrics-btn');
noteButton.textContent = '💖';
noteButton.style.position = 'fixed';
noteButton.style.bottom = '30px';
noteButton.style.right = '30px';
document.body.appendChild(noteButton);

noteButton.addEventListener('click', () => {
  lyricsNote.classList.toggle('hidden');
});
// === Play lyric snippets for 11 seconds (click lines) ===

// Keep track of the currently playing audio so we can stop it when another line is clicked
let currentAudio = null;
let currentTimeout = null;

function stopCurrentAudio() {
  if (currentTimeout) {
    clearTimeout(currentTimeout);
    currentTimeout = null;
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {
      console.warn('Error stopping audio:', e);
    }
    currentAudio = null;
  }
}

// Selector supports both versions: <li> inside #lyrics-list OR elements with class .lyric-line
const lyricElements = document.querySelectorAll('#lyrics-list li, .lyric-line');

lyricElements.forEach(elem => {
  elem.addEventListener('click', () => {
    // stop any previous audio
    stopCurrentAudio();

    const audioFile = elem.getAttribute('data-audio');
    if (!audioFile) {
      console.error('No data-audio attribute found for element', elem);
      return;
    }

    // create and play the audio
    const audio = new Audio(audioFile);
    currentAudio = audio;

    audio.play().catch(err => {
      console.error('Audio play failed:', err);
      currentAudio = null;
    });

    // stop the audio after 11 seconds (11000 ms)
    currentTimeout = setTimeout(() => {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (e) {
        console.warn('Error when stopping after timeout:', e);
      }
      currentAudio = null;
      currentTimeout = null;
    }, 11000);
  });
});

