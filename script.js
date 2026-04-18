(function () {
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("theme-dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  const themeRadios = document.querySelectorAll('input[name="theme"]');
  if (themeRadios.length) {
    const stored = localStorage.getItem("theme") || "light";
    themeRadios.forEach(function (r) {
      r.checked = r.value === stored;
    });
    themeRadios.forEach(function (r) {
      r.addEventListener("change", function () {
        if (r.checked) applyTheme(r.value);
      });
    });
  }

  const emailInput = document.getElementById("profileEmail");
  const phoneInput = document.getElementById("profilePhone");
  const saveProfileBtn = document.getElementById("saveProfile");
  const profileSavedMsg = document.getElementById("profileSavedMsg");

  if (emailInput && phoneInput) {
    emailInput.value = localStorage.getItem("profileEmail") || "";
    phoneInput.value = localStorage.getItem("profilePhone") || "";
  }

  if (saveProfileBtn && emailInput && phoneInput) {
    saveProfileBtn.addEventListener("click", function () {
      localStorage.setItem("profileEmail", emailInput.value.trim());
      localStorage.setItem("profilePhone", phoneInput.value.trim());
      if (profileSavedMsg) {
        profileSavedMsg.classList.remove("hidden");
        setTimeout(function () {
          profileSavedMsg.classList.add("hidden");
        }, 2000);
      }
    });
  }

  const optTranslit = document.getElementById("optTranslit");
  const optTranslation = document.getElementById("optTranslation");
  const saveReadingBtn = document.getElementById("saveReadingOpts");

  if (optTranslit && optTranslation) {
    optTranslit.checked = localStorage.getItem("show_translit") === "1";
    optTranslation.checked = localStorage.getItem("show_translation") === "1";
  }

  if (saveReadingBtn && optTranslit && optTranslation) {
    saveReadingBtn.addEventListener("click", function () {
      localStorage.setItem("show_translit", optTranslit.checked ? "1" : "0");
      localStorage.setItem("show_translation", optTranslation.checked ? "1" : "0");
    });
  }

  const searchInput = document.getElementById("surahSearch");
  const surahList = document.getElementById("surahList");
  const searchEmpty = document.getElementById("searchEmpty");

  if (searchInput && surahList) {
    const items = surahList.querySelectorAll("li");
    searchInput.addEventListener("input", function () {
      const q = searchInput.value.trim().toLowerCase().replace(/\s+/g, " ");
      let visible = 0;
      items.forEach(function (li) {
        const num = (li.getAttribute("data-num") || "").toLowerCase();
        const name = (li.getAttribute("data-name") || "").toLowerCase();
        const text = li.textContent.toLowerCase();
        const match =
          !q || num.includes(q) || name.includes(q) || text.includes(q);
        li.hidden = !match;
        if (match) visible += 1;
      });
      if (searchEmpty) {
        searchEmpty.classList.toggle("hidden", visible > 0);
      }
    });
  }

  const randomBtn = document.getElementById("randomSurahBtn");
  const resultText = document.getElementById("resultText");
  if (randomBtn && resultText) {
    const surahs = ["Аль-Фатиха", "Аль-Бакара", "Йа-Син"];
    randomBtn.addEventListener("click", function () {
      const i = Math.floor(Math.random() * surahs.length);
      resultText.textContent = "Случайная сура: " + surahs[i];
    });
  }

  const ayahSearchInput = document.getElementById("ayahSearch");
  const ayahListEl = document.querySelector(".ayah-list");
  const ayahSearchEmpty = document.getElementById("ayahSearchEmpty");

  if (ayahSearchInput && ayahListEl) {
    const ayahArticles = ayahListEl.querySelectorAll(".ayah");
    ayahSearchInput.addEventListener("input", function () {
      const raw = ayahSearchInput.value.trim();
      const q = raw.toLowerCase().replace(/\s+/g, " ");
      const digitsOnly = /^\d+$/.test(q);
      let visible = 0;
      ayahArticles.forEach(function (art) {
        const id = art.id || "";
        const numPart = id.replace(/^ayah-/, "");
        const text = art.textContent.toLowerCase();
        let match;
        if (!q) {
          match = true;
        } else if (digitsOnly) {
          match = numPart === q;
        } else {
          match = text.includes(q);
        }
        art.hidden = !match;
        if (match) visible += 1;
      });
      if (ayahSearchEmpty) {
        ayahSearchEmpty.classList.toggle("hidden", visible > 0 || !q);
      }
    });
  }
})();
