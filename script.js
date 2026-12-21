const card = document.querySelector(".card");
const openButton = document.querySelector("#openCard");
const musicButton = document.querySelector("#musicButton");
const musicLabel = document.querySelector("#musicLabel");

let isPlaying = false;
let musicPlayer;
let pendingPlay = false;
const songVideoId = "nlR0MkrRklg";

openButton.addEventListener("click", () => {
  card.classList.add("open");
  launchConfetti();
});

function launchConfetti() {
  const colors = ["#ffffff", "#e5b0c1", "#c5add2", "#f7dcb7", "#b98aa6"];

  for (let i = 0; i < 55; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.6 ? "50%" : "2px";
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2.4}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

musicButton.addEventListener("click", () => {
  if (isPlaying) {
    musicPlayer?.pauseVideo();
    isPlaying = false;
    musicButton.classList.remove("playing");
    musicLabel.textContent = "Play Santa Tell Me";
    return;
  }

  if (musicPlayer) {
    musicPlayer.playVideo();
  } else {
    pendingPlay = true;
  }
});

window.onYouTubeIframeAPIReady = () => {
  musicPlayer = new window.YT.Player("musicPlayer", {
    height: "1",
    width: "1",
    videoId: songVideoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: songVideoId,
      playsinline: 1,
    },
    events: {
      onReady: (event) => {
        if (pendingPlay) {
          event.target.playVideo();
        }
      },
      onStateChange: (event) => {
        if (event.data === window.YT.PlayerState.PLAYING) {
          isPlaying = true;
          pendingPlay = false;
          musicButton.classList.add("playing");
          musicLabel.textContent = "Pause Santa Tell Me";
        } else if (
          event.data === window.YT.PlayerState.PAUSED ||
          event.data === window.YT.PlayerState.ENDED
        ) {
          isPlaying = false;
          musicButton.classList.remove("playing");
          musicLabel.textContent = "Play Santa Tell Me";
        }
      },
    },
  });
};
