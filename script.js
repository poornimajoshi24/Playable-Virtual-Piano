const pianoKeys = document.querySelectorAll(".piano-keys .key");

let audio = new Audio('');

const playTune = (key) => {
  audio.src = `Audios/${key}.mp3`;
  audio.currentTime = 0; // replay instantly
  audio.play();
};


pianoKeys.forEach(key => {
  // calling playTune function with passing data-key value as an argument
  key.addEventListener("click", () =>
     playTune(key.dataset.key));
});


console.log("Welcome to Live Piano Project");