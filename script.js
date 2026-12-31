// ================== НАСТРОЙКИ ==================
const SECRET_PASSWORD = "снежинка";   // 👈 секретное слово
const FRIEND_NAME = "Настя";           // 👈 имя подруги

const MEMORY_STEPS = [
  {
    title: "Наши школьные годы 🏫",
    photos: [
      "photos/step1/1.jpeg",
      "photos/step1/2.jpeg",
      "photos/step1/3.jpeg"
    ],
    videos: [
      "photos/step1/video1.mp4",
      "photos/step1/video2.mp4",
      "photos/step1/video3.mp4"
    ]
  },
  {
    title: "Эх, любимый Волгоград 🌊",
    photos: [
      "photos/step2/1.jpeg",
      "photos/step2/2.jpeg"
    ],
    videos: [
      "photos/step2/video.mp4"
    ]
  },
  {
    title: "Наш звонок по фейс-тайму 📱",
    photos: [
      "photos/step3/1.jpeg",
      "photos/step3/2.jpeg",
      "photos/step3/3.jpeg"
    ]
  },
  {
    title: "Те самые легендарные фотографии 🔥",
    photos: [
      "photos/step4/1.jpeg",
      "photos/step4/2.jpeg"
    ]
  },
  {
    title: "Это мы на даче 🏡",
    photos: [
      "photos/step5/1.jpeg",
      "photos/step5/2.jpeg",
      "photos/step5/3.jpeg",
      "photos/step5/4.jpeg",
      "photos/step5/5.jpeg",
      "photos/step5/6.jpeg"
    ]
  },
  {
    title: "Это мы в зале 💪",
    photos: [
      "photos/step6/1.jpeg",
      "photos/step6/2.jpeg",
      "photos/step6/3.jpeg"
    ]
  },
  {
    title: "Это мы на фильме ФНАФ 2 🎬",
    photos: [
      "photos/step7/1.jpeg",
      "photos/step7/2.jpeg",
      "photos/step7/3.jpeg"
    ]
  },
  {
    title: "Рандом фотки, просто потому что хочу 😄",
    photos: [
      "photos/step8/1.jpeg",
      "photos/step8/2.jpeg",
      "photos/step8/3.jpeg"
    ]
  },
  {
    title: "Твой день рождения 🎂",
    photos: [
      "photos/step9/1.jpeg",
      "photos/step9/2.jpeg",
      "photos/step9/3.jpeg"
    ]
  },
  {
    title: "Рандом фотки 2.0 📸",
    photos: [
      "photos/step10/1.jpeg",
      "photos/step10/2.jpeg",
      "photos/step10/3.jpeg",
      "photos/step10/4.jpeg",
      "photos/step10/5.jpeg"
    ]
  },
  {
    title: "Наша прогулка по Москве 🏙️",
    photos: [
      "photos/step11/1.jpeg",
      "photos/step11/2.jpeg",
      "photos/step11/3.jpeg"
    ]
  }
];
// ==============================================

// ---------- Утилиты ----------
const $ = (sel) => document.querySelector(sel);
const showScreen = (id) => {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// ---------- Имя подруги ----------
$("#friend-name").textContent = FRIEND_NAME;

// ---------- СНЕГ ----------
function createSnow() {
  const layer = $("#snow-layer");
  const symbols = ["❄", "❅", "❆", "•", "*"];
  const count = 60;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake-item";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (8 + Math.random() * 18) + "px";
    flake.style.animationDuration = (6 + Math.random() * 10) + "s";
    flake.style.animationDelay = (-Math.random() * 10) + "s";
    flake.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
    layer.appendChild(flake);
  }
}
createSnow();

// ---------- МУЗЫКА ----------
const music = $("#bg-music");
const musicBtn = $("#music-toggle");

function tryPlayMusic() {
  music.volume = 0.6;
  music.play().catch(() => {});
}

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔇";
  }
});

// ---------- ВХОД ----------
const passwordInput = $("#password-input");
const unlockBtn = $("#unlock-btn");
const errorMsg = $("#error-msg");

function tryUnlock() {
  const entered = passwordInput.value.trim().toLowerCase();

  if (entered === SECRET_PASSWORD.toLowerCase()) {
    errorMsg.textContent = "";
    showScreen("#screen-letter");
    tryPlayMusic();
  } else {
    errorMsg.textContent = "Не то слово 🙈 Попробуй ещё раз!";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

unlockBtn.addEventListener("click", tryUnlock);
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tryUnlock();
});

// ---------- ПИСЬМО ----------
const openLetterBtn = $("#open-letter-btn");
const letterIntro = $("#letter-intro");
const letterContent = $("#letter-content");

openLetterBtn.addEventListener("click", () => {
  letterIntro.classList.add("hidden");
  letterContent.classList.remove("hidden");
  tryPlayMusic();
});

// ---------- ФОТО-ВОСПОМИНАНИЯ ----------
const toMemoriesBtn = $("#to-memories-btn");
const photosContainer = $("#photos-container");
const memoryTitle = $("#memory-title");
const nextMemoryBtn = $("#next-memory-btn");
const stepIndicator = $("#step-indicator");

let currentStep = 0;

function renderStep(stepIndex) {
  const step = MEMORY_STEPS[stepIndex];
  memoryTitle.textContent = step.title;
  photosContainer.innerHTML = "";

  // Видео
  if (step.videos && step.videos.length) {
    step.videos.forEach((src) => {
      const video = document.createElement("video");
      video.src = src;
      video.controls = true;
      video.playsInline = true;
      video.muted = true;
      video.className = "memory-video";
      video.preload = "metadata";
      photosContainer.appendChild(video);
    });
  }

  // Фото
  step.photos.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Наше фото";
    img.loading = "lazy";
    photosContainer.appendChild(img);
  });

  stepIndicator.textContent = `Шаг ${stepIndex + 1} из ${MEMORY_STEPS.length}`;

  // Кнопка "Дальше" / финал
  if (stepIndex === MEMORY_STEPS.length - 1) {
    nextMemoryBtn.textContent = "Финал ❤️";
    nextMemoryBtn.onclick = () => showScreen("#screen-final");
  } else {
    nextMemoryBtn.textContent = "Дальше →";
    nextMemoryBtn.onclick = () => {
      currentStep++;
      renderStep(currentStep);
      photosContainer.style.animation = "none";
      requestAnimationFrame(() => {
        photosContainer.style.animation = "fadeIn 0.6s ease";
      });
    };
  }
}

toMemoriesBtn.addEventListener("click", () => {
  currentStep = 0;
  renderStep(currentStep);
  showScreen("#screen-memories");
});