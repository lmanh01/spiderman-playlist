/* =========================================================
   PLAYLIST - JAVASCRIPT
========================================================= */

const pages = document.querySelectorAll(".page");
const endedScreen = document.getElementById("endedScreen");

/* Trang -> audio */
const musicByPage = {
  page2: document.getElementById("music1"),
  page3: document.getElementById("music2"),
  page4: document.getElementById("music3"),
  page5: document.getElementById("music4"),
  page6: document.getElementById("music5"),
  page7: document.getElementById("music6"),
  page8: document.getElementById("music7"),
  page9: document.getElementById("music8"),
  page10: document.getElementById("music9")
};

const allMusic = Object.values(musicByPage);

let currentPage = "page1";
let currentMusic = null;

/* =========================================================
   AUDIO
========================================================= */

function stopAllMusic(reset = true) {
  allMusic.forEach((audio) => {
    audio.pause();

    if (reset) {
      try {
        audio.currentTime = 0;
      } catch (error) {
        // Bỏ qua nếu audio chưa sẵn sàng seek.
      }
    }
  });

  currentMusic = null;
}

function playMusicForPage(pageId) {
  const audio = musicByPage[pageId];

  stopAllMusic(true);

  if (!audio) {
    return;
  }

  currentMusic = audio;

  /*
    Trang 3 -> 10 có loop trong HTML.
    Trang 2 (m1.mp3) không loop vì chỉ yêu cầu phát bình thường.
  */
  audio.currentTime = 0;

  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise.catch((error) => {
      /*
        Nếu trình duyệt chặn autoplay, thao tác click chuyển trang
        vẫn thường là user gesture nên audio sẽ phát được.
      */
      console.log("Không thể tự phát audio:", error);
    });
  }
}

/* =========================================================
   CHUYỂN TRANG
========================================================= */

function showPage(pageId) {
  const target = document.getElementById(pageId);

  if (!target) {
    return;
  }

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  target.classList.add("active");
  currentPage = pageId;

  /* Trang 1 không có nhạc */
  if (pageId === "page1") {
    stopAllMusic(true);
    return;
  }

  /* Trang 2 -> 10 tự chạy đúng bài */
  playMusicForPage(pageId);
}

/* =========================================================
   PLAY / PAUSE
========================================================= */

function toggleMusic() {
  if (!currentMusic) {
    return;
  }

  if (currentMusic.paused) {
    currentMusic.play().catch((error) => {
      console.log("Không thể phát audio:", error);
    });
  } else {
    currentMusic.pause();
  }
}

/* =========================================================
   KẾT THÚC
========================================================= */

function endProgram() {
  stopAllMusic(true);

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  endedScreen.classList.add("show");
  endedScreen.setAttribute("aria-hidden", "false");
}

/* =========================================================
   BUTTON EVENTS
========================================================= */

document.querySelectorAll(".image-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "toggleMusic") {
      toggleMusic();
      return;
    }

    if (action === "end") {
      endProgram();
      return;
    }

    if (action && action.startsWith("page")) {
      showPage(action);
    }
  });
});

/* =========================================================
   KHỞI ĐỘNG
========================================================= */

showPage("page1");
