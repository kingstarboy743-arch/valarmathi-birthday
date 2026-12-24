
// =================================
// VALARMATHI - MAGICAL BIRTHDAY
// =================================


// 1. GALAXY STAR ANIMATION

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  stars = [];

  for (let i = 0; i < 160; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.35 + 0.08,
      opacity: Math.random()
    });
  }
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach(star => {

    star.y -= star.speed;

    if (star.y < 0) {
      star.y = canvas.height;
      star.x = Math.random() * canvas.width;
    }

    star.opacity += (Math.random() - 0.5) * 0.04;
    star.opacity = Math.max(0.2, Math.min(1, star.opacity));

    ctx.beginPath();

    ctx.arc(
      star.x,
      star.y,
      star.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(255, 220, 255, ${star.opacity})`;

    ctx.shadowBlur = 10;
    ctx.shadowColor = "#c77dff";

    ctx.fill();

  });

  ctx.shadowBlur = 0;

  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateStars();


// 2. ENTER BIRTHDAY UNIVERSE

const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

enterBtn.addEventListener("click", () => {

  intro.classList.add("exit");

  mainContent.classList.remove("hidden");

  setTimeout(() => {
    intro.style.display = "none";
  }, 1300);

  createConfetti(60);

});


// 3. MUSIC PLAYER

const music = document.getElementById("birthdayAudio");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {

  if (music.paused) {

    try {

      await music.play();

      musicBtn.innerText = "♫ MUSIC ON";

    } catch (error) {

      musicBtn.innerText = "ADD MUSIC FILE";

      alert(
        "Add birthday-music.mp3 inside your assets folder."
      );

    }

  } else {

    music.pause();

    musicBtn.innerText = "♫ MUSIC OFF";

  }

});


// 4. SECTION NAVIGATION

function goToSection(sectionId) {

  document.getElementById(sectionId)
    .scrollIntoView({
      behavior: "smooth"
    });

}


// 5. BIRTHDAY CAKE

let candleBlown = false;

const wishBtn = document.getElementById("wishBtn");
const flame = document.getElementById("flame");
const wishMessage = document.getElementById("wishMessage");

wishBtn.addEventListener("click", () => {

  candleBlown = !candleBlown;

  if (candleBlown) {

    flame.style.display = "none";

    wishMessage.innerText =
      "Your wish is now travelling through the stars! ❤️✨";

    wishBtn.innerText = "LIGHT THE CANDLE AGAIN";

    createConfetti(35);

  } else {

    flame.style.display = "block";

    wishMessage.innerText =
      "Make another beautiful wish, Valarmathi.";

    wishBtn.innerText = "BLOW THE CANDLE ✨";

  }

});


// 6. MAGICAL GIFT BOX

const giftBtn = document.getElementById("giftBtn");
const giftBox = document.getElementById("giftBox");
const finalMessage = document.getElementById("finalMessage");

let giftOpened = false;

giftBtn.addEventListener("click", () => {

  giftOpened = !giftOpened;

  if (giftOpened) {

    giftBox.classList.add("open");

    finalMessage.classList.add("show");

    giftBtn.innerText = "YOUR SURPRISE IS OPENED ❤️";

    createConfetti(100);

    setTimeout(() => {

      finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    }, 400);

  } else {

    giftBox.classList.remove("open");

    finalMessage.classList.remove("show");

    giftBtn.innerText = "UNLOCK YOUR SURPRISE 💜";

  }

});


// 7. CONFETTI ANIMATION

function createConfetti(amount) {

  const colors = [
    "#ff8bd1",
    "#c49aff",
    "#ffe5a3",
    "#ffffff",
    "#a5d8ff"
  ];

  for (let i = 0; i < amount; i++) {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.width =
      Math.random() * 8 + 5 + "px";

    piece.style.height =
      Math.random() * 12 + 6 + "px";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.borderRadius =
      Math.random() > 0.5 ? "50%" : "2px";

    piece.style.animationDuration =
      Math.random() * 2 + 2 + "s";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4500);

  }

}


// 8. HANDLE MISSING PHOTOS

document.querySelectorAll(".memory-card img").forEach(img => {

  img.addEventListener("error", () => {

    img.style.display = "none";

    img.parentElement.style.background =
      "linear-gradient(145deg, #51235e, #1b1033)";

  });

});

console.log("Valarmathi's magical universe is ready! ❤️");
