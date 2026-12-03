(function () {
  var STORAGE_KEY = "anchor_site_lang";

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "zh" || q === "en") return q;
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "zh";
  }

  function currentLang() {
    return document.documentElement.getAttribute("data-active-lang") === "en" ? "en" : "zh";
  }

  function applyLang(lang) {
    var normalized = lang === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-active-lang", normalized);
    document.documentElement.setAttribute("lang", normalized === "en" ? "en" : "zh-CN");

    if (document.body) {
      var titleZh = document.body.getAttribute("data-title-zh");
      var titleEn = document.body.getAttribute("data-title-en");
      if (normalized === "en" && titleEn) document.title = titleEn;
      else if (normalized === "zh" && titleZh) document.title = titleZh;
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = normalized === "en" ? "中文" : "EN";
      toggle.setAttribute("aria-label", normalized === "en" ? "切换到中文" : "Switch to English");
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (_) {}

    window.dispatchEvent(new CustomEvent("anchor:langchange", { detail: { lang: normalized } }));
  }

  applyLang(resolveInitialLang());

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(resolveInitialLang());

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyLang(currentLang() === "en" ? "zh" : "en");
      });
    }

    // 1. Scroll reveal observer
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    // 2. Interactive 4-Step iPhone Showcase
    var tabs = document.querySelectorAll(".workflow-tab");
    var phoneBezel = document.getElementById("workflow-bezel");
    var phoneImg = document.getElementById("workflow-screen");
    if (tabs.length && phoneBezel && phoneImg) {
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) {
            t.classList.remove("active");
            t.setAttribute("aria-selected", "false");
          });
          tab.classList.add("active");
          tab.setAttribute("aria-selected", "true");

          var src = tab.getAttribute("data-src");
          var orient = tab.getAttribute("data-orientation");
          phoneBezel.classList.toggle("is-landscape", orient === "landscape");
          phoneImg.style.opacity = "0.25";
          window.setTimeout(function () {
            phoneImg.src = src;
            phoneImg.onload = function () { phoneImg.style.opacity = "1"; };
            window.setTimeout(function () { phoneImg.style.opacity = "1"; }, 120);
          }, 120);
        });
      });
    }

    // 3. Cinema 60s Film Player Overlay
    var promoVideo = document.getElementById("promo-video");
    var promoOverlay = document.getElementById("promo-overlay");
    var heroWatchBtn = document.getElementById("hero-watch-btn");

    function startPromoFilm() {
      if (!promoVideo || !promoOverlay) return;
      promoOverlay.classList.add("is-hidden");
      promoVideo.controls = true;
      var playPromise = promoVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }

    if (promoOverlay && promoVideo) {
      promoOverlay.addEventListener("click", startPromoFilm);
      promoVideo.addEventListener("ended", function () {
        promoOverlay.classList.remove("is-hidden");
      });
    }

    if (heroWatchBtn && promoVideo) {
      heroWatchBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var section = document.getElementById("film");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(startPromoFilm, 520);
      });
    }

    // 4. Interactive Mac Notch Island toggle on click/touch
    var notchIsland = document.getElementById("notch-island");
    if (notchIsland) {
      notchIsland.addEventListener("click", function () {
        notchIsland.classList.toggle("is-open");
      });
    }

    // 5. Interactive Pixel Ocean Desk Pet Playground
    var petData = {
      crab: {
        img: "media/pet-crab.svg",
        zh: [
          "小螃蟹正在帮你的 Mac 盯着构建进度… 12/12 全通过 ✓",
          "蓝牙已重新连上 iPhone，所有状态已悄悄同步 ⚓️",
          "别戳钳子呀！今天已经稳稳推进 3 个任务啦！"
        ],
        en: [
          "Crab is watching your Mac build… 12/12 tests green ✓",
          "Bluetooth reconnected to iPhone — everything is synced ⚓️",
          "Watch the claws! You've already moved 3 tasks forward today!"
        ]
      },
      jelly: {
        img: "media/pet-jelly.svg",
        zh: [
          "轻轻漂着陪你专注，不需要频繁切窗口打断思绪。",
          "离开桌前一会儿也没关系，回来我会帮你接上进度。",
          "咕噜咕噜… 喝口水休息 3 分钟再继续吧。"
        ],
        en: [
          "Drifting quietly while you focus — no noisy window switching.",
          "Stepped away? I'll keep your return recap ready.",
          "Bloop… take a 3-minute breather and hydrate!"
        ]
      },
      octopus: {
        img: "media/pet-octopus.svg",
        zh: [
          "三条任务线并行中：毕业设计、Anchor安可、课程论文！",
          "哪条线需要你回复，我会第一时间在横屏桌台亮灯提醒。",
          "八条触手都记着呢，绝不让上下文跑丢。"
        ],
        en: [
          "Tracking 3 parallel threads cleanly without mental clutter.",
          "Need to answer a prompt? I'll softly glow on your desk stand.",
          "All eight arms on deck — zero lost context."
        ]
      },
      hermit: {
        img: "media/pet-hermit.svg",
        zh: [
          "躲在沙盒壳壳里最安心：只读你亲手授权的目录。",
          "不上传无关文件，iCloud 数据只存在你自己的私有库里。",
          "探出头看看——任务刚完成一步，真棒！"
        ],
        en: [
          "Cozy inside the macOS App Sandbox — only folders you approve.",
          "Zero tracking servers. iCloud sync stays in your Private DB.",
          "Peeking out… another step just finished cleanly!"
        ]
      },
      squid: {
        img: "media/pet-squid.svg",
        zh: [
          "咻！在 iPhone 上轻轻一滑，Mac 立刻带你直达现场！",
          "按 ⌃⌥A 随时呼出刘海岛，不用在桌面上翻找窗口。",
          "电量满满，随时准备陪你开启下一个专注时段！"
        ],
        en: [
          "Zoom! Swipe up on iPhone and jump straight back on Mac!",
          "Press ⌃⌥A anytime to peek at the Notch Island.",
          "Charged up and ready for your next focused sprint!"
        ]
      }
    };

    var petButtons = document.querySelectorAll(".pet-choice");
    var petActor = document.getElementById("pet-actor");
    var petSpeech = document.getElementById("pet-speech");
    var pokeBtn = document.getElementById("pet-poke-btn");
    var activePetKey = "crab";
    var speechIndex = 0;

    function triggerHop() {
      if (!petActor) return;
      petActor.classList.remove("is-hopping");
      void petActor.offsetWidth;
      petActor.classList.add("is-hopping");
    }

    function renderPet(advanceLine) {
      var info = petData[activePetKey];
      if (!info || !petActor || !petSpeech) return;
      var lines = info[currentLang()] || info.zh;
      if (advanceLine) {
        speechIndex = (speechIndex + 1) % lines.length;
      } else {
        speechIndex = speechIndex % lines.length;
      }
      petActor.src = info.img;
      petSpeech.textContent = lines[speechIndex];
    }

    if (petButtons.length) {
      petButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          petButtons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          activePetKey = btn.getAttribute("data-pet") || "crab";
          speechIndex = 0;
          renderPet(false);
          triggerHop();
        });
      });
    }

    function pokePet() {
      renderPet(true);
      triggerHop();
    }

    if (pokeBtn) pokeBtn.addEventListener("click", pokePet);
    if (petActor) petActor.addEventListener("click", pokePet);
    window.addEventListener("anchor:langchange", function () { renderPet(false); });
  });
})();
