const data = document.querySelectorAll("[data-sound]");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("mute");
const stopBtn = document.getElementById("stop"); 

let isMuted = false;

const sounds = {
  dog: new Audio("./sounds/dog.mp3"),
  clap: new Audio("./sounds/clap.mp3"),
  pop: new Audio("./sounds/pop.mp3"),
  laugh: new Audio("./sounds/laugh.mp3")
};

function stopAllSounds() {
  Object.values(sounds).forEach(sound => {
    sound.pause();
    sound.currentTime = 0; 
  });
}

data.forEach(button => {
  button.addEventListener("click", () => {
    stopAllSounds(); 

    const soundName = button.getAttribute("data-sound");
    const audio = sounds[soundName];

    audio.volume = isMuted ? 0 : parseFloat(volumeSlider.value);
    audio.play();
  });
});

volumeSlider.addEventListener("input", () => {
  if (!isMuted) {
    Object.values(sounds).forEach(sound => {
      sound.volume = parseFloat(volumeSlider.value);
    });
  }
});

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.textContent = isMuted ? "Unmute" : "Mute";

  Object.values(sounds).forEach(sound => {
    sound.volume = isMuted ? 0 : parseFloat(volumeSlider.value);
  });
});


stopBtn.addEventListener("click", stopAllSounds);
