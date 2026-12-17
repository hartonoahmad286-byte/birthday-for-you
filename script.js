// Navigasi halaman
const pages = {
  opening: document.getElementById("page-opening"),
  letter: document.getElementById("page-letter"),
  notes: document.getElementById("page-notes")
};

function showPage(pageName) {
  Object.values(pages).forEach(page => page.classList.add("hidden"));
  pages[pageName].classList.remove("hidden");
}

const envelopeButton = document.getElementById("envelopeButton");
envelopeButton.addEventListener("click", () => {
  envelopeButton.classList.add("opened");
  window.setTimeout(() => showPage("letter"), 650);
});

document.getElementById("toNotesButton").addEventListener("click", () => showPage("notes"));
document.getElementById("backOpeningButton").addEventListener("click", () => {
  envelopeButton.classList.remove("opened");
  showPage("opening");
});
document.getElementById("backLetterButton").addEventListener("click", () => showPage("letter"));

// Little Notes: pesan akan dipilih secara acak dan tidak langsung mengulang pesan terakhir.
const messages = [
  "Semoga setiap langkahmu dipenuhi hal-hal baik.",
  "Jangan lupa, kamu pantas mendapatkan kebahagiaan.",
  "Terima kasih sudah menjadi bagian dari cerita yang indah.",
  "Semoga semua impianmu menemukan jalannya untuk terwujud.",
  "Hari ini adalah pengingat bahwa kehadiranmu berarti.",
  "Take your time. You are doing better than you think.",
  "Semoga kamu selalu punya alasan kecil untuk tersenyum.",
  "Aku bangga atas setiap pencapaian yang kamu raih sayang",
  "One little reminder: you are appreciated. ♡"
];
let previousMessageIndex = -1;

function showRandomNote() {
  let index;
  do {
    index = Math.floor(Math.random() * messages.length);
  } while (messages.length > 1 && index === previousMessageIndex);

  previousMessageIndex = index;
  document.getElementById("noteMessage").textContent = messages[index];
  document.getElementById("noteModal").classList.remove("hidden");
}

function closeNote() {
  document.getElementById("noteModal").classList.add("hidden");
}

document.getElementById("bottleButton").addEventListener("click", showRandomNote);
document.getElementById("takeNoteButton").addEventListener("click", showRandomNote);
document.getElementById("anotherNoteButton").addEventListener("click", showRandomNote);
document.getElementById("closeModalButton").addEventListener("click", closeNote);
document.getElementById("noteModal").addEventListener("click", event => {
  if (event.target.id === "noteModal") closeNote();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNote();
});

// Musik MP3 dari file lagu.mp3
const music = new Audio("./lagu.mp3");
music.loop = true;
music.volume = 0.65;
let musicIsPlaying = false;

async function startMusic() {
  try {
    await music.play();
    musicIsPlaying = true;
    document.getElementById("musicIcon").textContent = "♫";
    document.getElementById("musicLabel").textContent = "Music on";
    document.getElementById("musicButton").setAttribute("aria-label", "Matikan musik");
  } catch (error) {
    console.error("Musik gagal diputar:", error);
    alert("Musik belum bisa diputar. Coba tekan tombol Play music lagi.");
  }
}

function stopMusic() {
  music.pause();
  musicIsPlaying = false;
  document.getElementById("musicIcon").textContent = "♫";
  document.getElementById("musicLabel").textContent = "Play music";
  document.getElementById("musicButton").setAttribute("aria-label", "Nyalakan musik");
}

document.getElementById("musicButton").addEventListener("click", async () => {
  if (musicIsPlaying) {
    stopMusic();
  } else {
    await startMusic();
  }
});
