const names = [
  "ٱللّٰه‎", "ٱلرَّحْمَـٰنُ", "ٱلرَّحِيمُ", "ٱلْمَلِكُ", "ٱلْقُدُّوسُ",
  "ٱلسَّلَامُ", "ٱلْمُؤْمِنُ", "ٱلْمُهَيْمِنُ", "ٱلْعَزِيزُ", "ٱلْجَبَّارُ",
  "ٱلْمُتَكَبِّرُ", "ٱلْخَالِقُ", "ٱلْبَارِئُ", "ٱلْمُصَوِّرُ", "ٱلْغَفَّارُ"
  // باقی 99 نام شامل کریں...
];

let score = 0;
const gameArea = document.getElementById("game-area");
const targetWordEl = document.getElementById("target-word");
const scoreEl = document.getElementById("score");

let targetWord = "";

function playAudio(name) {
  const audio = new Audio("audio/" + name + ".mp3"); // audio folder میں رکھیں
  audio.play();
}

function setNewRound() {
  gameArea.innerHTML = "";
  targetWord = names[Math.floor(Math.random() * names.length)];
  targetWordEl.innerText = targetWord;
  playAudio(targetWord);

  const options = [targetWord];
  while (options.length < 6) {
    const rand = names[Math.floor(Math.random() * names.length)];
    if (!options.includes(rand)) options.push(rand);
  }

  options.sort(() => Math.random() - 0.5);

  options.forEach(name => {
    const wordEl = document.createElement("div");
    wordEl.classList.add("word");

    // لفظ
    const textEl = document.createElement("div");
    textEl.innerText = name;

    // اسپیکر
    const speakerEl = document.createElement("div");
    speakerEl.classList.add("speaker");
    speakerEl.innerText = "🔊";
    speakerEl.addEventListener("click", (e) => {
      e.stopPropagation(); // click event لفظ والے پر نہ جائے
      playAudio(name);
    });

    wordEl.appendChild(textEl);
    wordEl.appendChild(speakerEl);

    wordEl.addEventListener("click", () => {
      if (name === targetWord) {
        score++;
        scoreEl.innerText = score;
        setNewRound();
      } else {
        wordEl.style.background = "#ffcccc";
      }
    });

    gameArea.appendChild(wordEl);
  });
}

setNewRound();
