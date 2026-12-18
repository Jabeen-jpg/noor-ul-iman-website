/* ==========================================================================
   Noor ul Iman Islamic Institute — Interactive Behaviour & Course Data
   ========================================================================== */

(function () {
  "use strict";

  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbzWvk6TTrem9QvtuQsWVu32lENzMfIKMpSnyRAVJhvtDS0SuJtEbC4d7N3zzI6a-qSW/exec";
  const WHATSAPP_NUMBER = "923014798314";

  /* ------------------------------------------------------------------------
     15 Courses — Word-for-Word Details
     ------------------------------------------------------------------------ */
  const COURSES_DATA = [
    {
      slug: "noorani-qaida",
      title: "Noorani Qaida",
      selectValue: "Noorani Qaida",
      group: "Quran & Tajweed",
      badge: "BEGINNERS",
      arabic: "أَ بَ تَ",
      intro:
        "The first step and the traditional foundation of reading the Quran — Arabic letters, their sounds, joining letters and the basic reading rules in the proven Noorani order, taught with patience.",
      forWho: "For: children and complete beginners",
      whoDetail:
        "For children and complete beginners — anyone starting to read Arabic and the Quran for the first time.",
      learnPoints: [
        "Recognise every Arabic letter and its correct sound",
        "Join letters together to read whole words",
        "Learn harakat and the basic reading rules",
        "Read short words and sentences with confidence",
        "Build a strong foundation for Tajweed and the Quran",
      ],
      hadith:
        '"The best of you are those who learn the Quran and teach it. — Sahih Bukhari"',
      motivation:
        "Every great Qari once started with the very first letter — your journey begins today.",
      glimpseVideos: [],
    },
    {
      slug: "nazra",
      title: "Nazra (Quran Reading)",
      detailTitle: "Nazra (Complete Quran)",
      selectValue: "Nazra",
      group: "Quran & Tajweed",
      badge: "READING",
      arabic: "نَاظَرَۃ",
      intro:
        "Fluent Quran reading by looking (Nazra) — read the whole Quran smoothly and confidently, with Tajweed, from wherever you are now.",
      forWho: "For: students who have finished the Qaida",
      whoDetail:
        "For students who have finished the Qaida and want to read the whole Quran.",
      learnPoints: [
        "Read the Quran fluently, page by page",
        "Correct Tajweed while you read",
        "How to keep a steady, confident pace",
        "Reading practice with live correction in every lesson",
        "Reach the whole Quran, from the first page to the last",
      ],
      hadith:
        '"Whoever reads a letter from the Book of Allah will have one reward, and the reward will be multiplied by ten. — Jami Tirmidhi"',
      motivation:
        "Every page you read fluently is a page that stays with you.",
      glimpseVideos: ["gBy3SFW11t8"],
    },
    {
      slug: "basic-tajweed",
      title: "Tajweed (Basic)",
      selectValue: "Basic Tajweed",
      group: "Quran & Tajweed",
      badge: "BASIC",
      arabic: "تَجْوِيد",
      intro:
        "Tajweed from the very basics — the correct pronunciation of every Arabic letter and the first rules of recitation, with every mistake corrected live by your teacher.",
      forWho: "For: beginners and new students",
      whoDetail:
        "For beginners and new students — anyone starting Tajweed for the first time.",
      learnPoints: [
        "Correct pronunciation of every letter (Makharij)",
        "Harakat and the basic rules of reading",
        "Noon and Meem rules, in easy steps",
        "How to read slowly and clearly, letter by letter",
        "Recite short surahs with correct Tajweed",
      ],
      hadith:
        '"The one who recites the Quran fluently will be with the noble, obedient angels. — Sahih Bukhari, Sahih Muslim"',
      motivation: "Correct recitation starts with one letter at a time.",
      glimpseVideos: [],
    },
    {
      slug: "advanced-tajweed",
      title: "Tajweed (Advance)",
      selectValue: "Advanced Tajweed",
      group: "Quran & Tajweed",
      badge: "ADVANCE",
      arabic: "إتْقَان",
      intro:
        "Advanced Tajweed rules for students who already read the Quran — the finer rules of recitation, fluency and beautiful recitation, with live correction on every verse.",
      forWho: "For: students who already read the Quran",
      whoDetail:
        "For students who already read the Quran and want to perfect their Tajweed.",
      learnPoints: [
        "The advanced rules of Madd and Waqf",
        "The finer rules of Noon, Meem and Laam",
        "How to recite fluently without stopping on mistakes",
        "The rules of beautiful recitation (Tarteel)",
        "Recite long passages with full Tajweed, checked live",
      ],
      hadith: '"Beautify the Quran with your voices. — Sunan Abu Dawud"',
      motivation:
        "Beautiful recitation is not a talent — it is a skill built verse by verse.",
      glimpseVideos: ["HXHRPpP9r5U", "YfQl8wPdlEQ"],
    },
    {
      slug: "namaz",
      title: "Namaz",
      selectValue: "Namaz",
      group: "Ibadat & Daily Life",
      badge: "PRAYER",
      arabic: "صَلَاة",
      intro:
        "Learn Salah step by step — what to say in every position, with correct recitation and the duas of prayer. Also learn duas after prayer. Seek Allah's Protection.",
      detailIntro:
        "Learn Salah step by step — how to perform wudu and prayer, what to say in every position, with correct recitation and the duas of prayer.",
      forWho: "For: children and new learners of prayer",
      whoDetail:
        "For children and new learners of prayer — anyone who wants to pray correctly and with understanding.",
      learnPoints: [
        "How to perform wudu, step by step",
        "The complete Salah, position by position",
        "What to recite in every part of the prayer",
        "The duas of prayer, with correct pronunciation",
        "Common mistakes in Salah and how to correct them",
      ],
      hadith:
        '"On the Day of Judgement, the first thing a person will be asked about is their prayer. — Jami Tirmidhi"',
      motivation:
        "When your prayer is right, the rest of your life falls into place.",
      glimpseVideos: [],
    },
    {
      slug: "masnoon-duas",
      title: "Masnoon Duas",
      selectValue: "Masnoon Duas",
      group: "Ibadat & Daily Life",
      badge: "DAILY DUAS",
      arabic: "دُعَاء",
      intro:
        "The duas of the Prophet (peace be upon him) for daily life — morning and evening, eating, sleeping, travelling and more — learnt with correct pronunciation.",
      detailIntro:
        "The duas of the Prophet (peace be upon him) for daily life — morning and evening, eating, sleeping, travelling and more — learnt with correct pronunciation and their meanings.",
      forWho: "For: every student, at every level",
      whoDetail:
        "For every student, at every level — children, mothers and anyone who wants the duas of the Prophet (peace be upon him) in their day.",
      learnPoints: [
        "Morning and evening duas, with correct pronunciation",
        "Duas for eating, drinking and sleeping",
        "Duas for leaving and entering the home",
        "Duas for travelling and everyday moments",
        "The meanings of the duas, so you know what you are asking",
      ],
      hadith: '"Dua is worship. — Jami Tirmidhi"',
      motivation:
        "A dua learnt today is a habit that protects you every day.",
      glimpseVideos: [],
    },
    {
      slug: "azkar-hifz",
      title: "Azkar Hifz",
      selectValue: "Azkar Hifz",
      group: "Ibadat & Daily Life",
      badge: "HIFZ",
      arabic: "أَذْكَار",
      intro:
        "The daily azkar of morning, evening and night, learnt with correct pronunciation, so your daily protection becomes part of your routine.",
      detailIntro:
        "The daily azkar of morning, evening and night, learnt by heart with correct pronunciation and their meanings, so your daily protection becomes part of your routine.",
      forWho: "For: every student, at every level",
      whoDetail:
        "For every student, at every level — children, mothers and anyone who wants the daily azkar in their life.",
      learnPoints: [
        "Morning azkar, learnt by heart",
        "Evening azkar, learnt by heart",
        "Night azkar before sleeping",
        "The meanings of the azkar, so you understand what you read",
        "How to make azkar a daily habit for the whole family",
      ],
      hadith:
        '"The example of the one who remembers Allah and the one who does not is like that of the living and the dead. — Sahih Bukhari"',
      motivation:
        "The morning and evening azkar are a wall of protection around you.",
      glimpseVideos: [],
    },
    {
      slug: "surah-kahaf",
      title: "Surah Kahaf",
      selectValue: "Surah Kahaf",
      group: "Hifz & Tadabbur",
      badge: "HIFZ",
      arabic: "كَهْف",
      intro:
        "Memorise Surah Al-Kahf completely, with Tajweed, daily small portions, regular revision and a full recitation check at the end.",
      forWho: "For: students who want to memorise with a set plan",
      whoDetail:
        "For students who want to memorise with a set plan — children and adults who can give a little time every day.",
      learnPoints: [
        "Surah Al-Kahf, memorised portion by portion",
        "Correct Tajweed in every verse you memorise",
        "A daily revision plan, so nothing is forgotten",
        "The meaning of the surah, in easy words",
        "A full recitation check of the whole surah at the end",
      ],
      hadith:
        '"Whoever memorises the first ten verses of Surah Al-Kahf will be protected from the Dajjal. — Sahih Muslim"',
      motivation:
        "One small portion every day — and one day the whole surah will be in your heart.",
      glimpseVideos: [],
    },
    {
      slug: "surah-mulk",
      title: "Surah Mulk",
      selectValue: "Surah Mulk",
      group: "Hifz & Tadabbur",
      badge: "HIFZ",
      arabic: "مُلْك",
      intro:
        "Memorise Surah Al-Mulk completely, with Tajweed, daily small portions, regular revision and a full recitation check at the end.",
      forWho: "For: students who want to memorise with a set plan",
      whoDetail:
        "For students who want to memorise with a set plan — children and adults who can give a little time every day.",
      learnPoints: [
        "Surah Al-Mulk, memorised portion by portion",
        "Correct Tajweed in every verse you memorise",
        "A daily revision plan, so nothing is forgotten",
        "The meaning of the surah, in easy words",
        "A full recitation check of the whole surah at the end",
      ],
      hadith:
        '"There is a surah of the Quran, thirty verses long, which interceded for a man until he was forgiven — it is Surah Al-Mulk. — Jami Tirmidhi"',
      motivation:
        "Thirty verses, learnt by heart — a surah that speaks for you.",
      glimpseVideos: [],
    },
    {
      slug: "asma-ul-husna",
      title: "Asma Ul Husna",
      selectValue: "Asma Ul Husna",
      group: "Hifz & Tadabbur",
      badge: "IN-DEPTH",
      arabic: "أَسْمَاء",
      intro:
        "Memorise all 99 Names of Allah with their meanings and tadabbur (deep reflection), in a simple order that makes them easy to remember.",
      detailIntro:
        "Memorise all 99 Names of Allah with their meanings and tadabbur (deep reflection), in a simple order that makes them easy to remember — for children, mothers and every learner.",
      forWho: "For: children, mothers and every learner",
      whoDetail:
        "For children, mothers and every learner — no previous memorisation needed.",
      learnPoints: [
        "All 99 Names of Allah, in a simple order",
        "The meaning of every Name, in easy words",
        "Tadabbur — reflecting on what each Name means for your life",
        "Daily revision, so the Names stay in your memory",
        "Recite the Names fluently, from the first to the last",
      ],
      hadith:
        '"Allah has ninety-nine Names; whoever memorises them will enter Paradise. — Sahih Bukhari, Sahih Muslim"',
      motivation: "Every Name you memorise is a step closer to Allah.",
      glimpseVideos: [],
    },
    {
      slug: "40-ahadees",
      title: "40 Ahadees",
      selectValue: "40 Ahadees",
      group: "Hifz & Tadabbur",
      badge: "SUNNAH",
      arabic: "حَدِيْث",
      intro:
        "Memorise 40 ahadees of the Prophet (peace be upon him) with their meanings — short, authentic sayings to live by, learnt one by one.",
      forWho: "For: students of every age",
      whoDetail:
        "For students of every age — children, mothers and anyone who wants the words of the Prophet (peace be upon him) in their heart.",
      learnPoints: [
        "40 short ahadees, memorised one by one",
        "The meaning of every hadith, in easy words",
        "How each hadith guides our daily life",
        "Daily revision, so the ahadees stay in your memory",
        "Recite all 40 ahadees fluently, from the first to the last",
      ],
      hadith:
        '"Whoever travels a path seeking knowledge, Allah will make easy for him a path to Paradise. — Sahih Muslim"',
      motivation: "One hadith learnt is one light for your whole life.",
      glimpseVideos: [],
    },
    {
      slug: "seerah-lectures",
      title: "Seerah Lectures",
      selectValue: "Seerah Lectures",
      group: "Seerah & Tarbiyah",
      badge: "SEERAH",
      arabic: "سِيْرَة",
      intro:
        "Lectures on the life of the Prophet Muhammad (peace be upon him) — lessons of character, patience and guidance for everyday life.",
      detailIntro:
        "Lectures on the life of the Prophet Muhammad (peace be upon him) — lessons of character, patience and guidance for everyday life, for students of every age.",
      forWho: "For: students of every age",
      whoDetail:
        "For students of every age — children, mothers and anyone who wants to know the Seerah.",
      learnPoints: [
        "The life of the Prophet (peace be upon him), from birth to the end",
        "Lessons of character, patience and kindness",
        "How the Seerah guides our daily life today",
        "Stories that children remember and love",
        "Questions and discussion in every lecture",
      ],
      hadith:
        '"I was sent only to perfect good character. — Musnad Ahmad"',
      motivation:
        "Reading the Seerah is not just history — it is joining your life to the life of the Prophet (ﷺ).",
      glimpseVideos: [],
    },
    {
      slug: "teacher-training",
      title: "Teacher Training",
      selectValue: "Teacher Training",
      group: "Seerah & Tarbiyah",
      badge: "FOR TEACHING",
      arabic: "تَدْرِيب",
      intro:
        "Training for those who want to teach — how to teach Quran with patience, correct Tajweed and good character.",
      detailIntro:
        "Training for those who want to teach — how to teach the Quran with patience, correct Tajweed and good character, so your students love learning.",
      forWho: "For: future teachers",
      whoDetail:
        "For future teachers — anyone who wants to teach the Quran to children or adults.",
      learnPoints: [
        "How to teach Quran lessons, step by step",
        "How to correct students with patience and kindness",
        "How to keep children interested in every lesson",
        "Correct Tajweed for teachers, checked and improved",
        "How to plan lessons and track a student's progress",
      ],
      hadith:
        '"The best of you are those who learn the Quran and teach it. — Sahih Bukhari"',
      motivation: "The one who teaches learns the most.",
      glimpseVideos: [],
    },
    {
      slug: "social-training",
      title: "Social Training",
      selectValue: "Social Training",
      group: "Skills & Social Training",
      badge: "SELF GROOMING",
      arabic: "توَاصُل",
      intro:
        "Learn how to speak and present yourself with confidence — and how to use social media in a good and safe way.",
      forWho: "For: students who want practical skills too",
      whoDetail:
        "For students who want practical skills too — children and young learners who want confidence in everyday life.",
      learnPoints: [
        "How to speak and present yourself with confidence",
        "How to share good and useful content online",
        "How to use social media in a good and safe way",
        "How to talk to people with good manners and respect",
        "How to carry yourself as a Muslim in public and online",
      ],
      hadith:
        '"The most beloved of you to me, and the closest to me on the Day of Resurrection, are those with the best character. — Jami Tirmidhi"',
      motivation:
        "Good character is the first thing people learn from you.",
      glimpseVideos: [],
    },
    {
      slug: "video-editing",
      title: "Video Editing",
      selectValue: "Video Editing",
      group: "Skills & Social Training",
      badge: "SKILLS",
      arabic: "تَحْرِير",
      intro:
        "Video editing and post editing, from the basics to a finished video — so students can share good content with confidence.",
      forWho: "For: students who like making videos",
      whoDetail:
        "For students who like making videos — children and young learners who want to share good content.",
      learnPoints: [
        "Video editing, from the basics to a finished video",
        "Post editing for clean, beautiful posts",
        "How to make videos that carry a good message",
        "How to plan, record and finish a video, step by step",
        "How to share your videos in a good and safe way",
      ],
      hadith:
        '"Whoever calls people to guidance will receive the same reward as all those who follow him. — Sahih Muslim"',
      motivation:
        "One good video from you can carry the message of deen to someone's heart.",
      glimpseVideos: [],
    },
  ];

  const PHONE_RULES = {
    "+92": { label: "Pakistan (+92)", short: "PAK +92", lengths: [10], msg: "Please enter a 10-digit number for Pakistan (+92)." },
    "+44": { label: "United Kingdom (+44)", short: "UK +44", lengths: [10], msg: "Please enter a 10-digit number for United Kingdom (+44)." },
    "+1-US": { code: "+1", label: "United States (+1)", short: "USA +1", lengths: [10], msg: "Please enter a 10-digit number for United States (+1)." },
    "+1-CA": { code: "+1", label: "Canada (+1)", short: "CAN +1", lengths: [10], msg: "Please enter a 10-digit number for Canada (+1)." },
    "+61": { label: "Australia (+61)", short: "AUS +61", lengths: [9], msg: "Please enter a 9-digit number for Australia (+61)." },
    "+33": { label: "France (+33)", short: "FRA +33", lengths: [9], msg: "Please enter a 9-digit number for France (+33)." },
    "+49": { label: "Germany (+49)", short: "GER +49", lengths: [10, 11], msg: "Please enter a 10 or 11-digit number for Germany (+49)." },
    "+31": { label: "Netherlands (+31)", short: "NET +31", lengths: [9], msg: "Please enter a 9-digit number for Netherlands (+31)." },
    "+966": { label: "Saudi Arabia (+966)", short: "SAU +966", lengths: [9], msg: "Please enter a 9-digit number for Saudi Arabia (+966)." },
    "+971": { label: "United Arab Emirates (+971)", short: "UAE +971", lengths: [9], msg: "Please enter a 9-digit number for United Arab Emirates (+971)." },
  };

  /* ------------------------------------------------------------------------
     Header Dropdowns (Click-only, one open at a time)
     ------------------------------------------------------------------------ */
  function initDropdowns() {
    const navItems = document.querySelectorAll(".nav-item[data-dropdown]");
    if (!navItems.length) return;

    function closeAll(except) {
      navItems.forEach((item) => {
        if (item !== except) {
          item.classList.remove("open");
          const btn = item.querySelector("button.nav-link");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    }

    navItems.forEach((item) => {
      const btn = item.querySelector("button.nav-link");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains("open");
        closeAll(item);
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        } else {
          item.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-item[data-dropdown]")) {
        closeAll(null);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll(null);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("mobileDrawerClose");
    const backdrop = document.getElementById("mobileDrawerBackdrop");
    if (!drawer || !openBtn) return;

    function setDrawer(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Booking Form Helpers & Validation
     ------------------------------------------------------------------------ */
  function preselectCourseInForm(courseVal) {
    const courseSel = document.getElementById("bookCourse");
    if (!courseSel || !courseVal) return;
    courseSel.value = courseVal;
  }

  function preselectCountryInForm(countryVal) {
    const countrySel = document.getElementById("bookCountry");
    if (!countrySel || !countryVal) return;
    countrySel.value = countryVal;
  }

  function scrollToBookingForm(courseVal, countryVal) {
    const formCard = document.getElementById("booking-form");
    if (!formCard) {
      const params = new URLSearchParams();
      if (courseVal) params.set("book", courseVal);
      if (countryVal) params.set("country", countryVal);
      window.location.href = `index.html?${params.toString()}#booking-form`;
      return;
    }
    if (courseVal) preselectCourseInForm(courseVal);
    if (countryVal) preselectCountryInForm(countryVal);
    formCard.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      const nameInput = document.getElementById("bookName");
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 350);
  }

  function initDropdownActions() {
    document.querySelectorAll("[data-select-course]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const val = el.getAttribute("data-select-course");
        const slug = el.getAttribute("data-scroll-course");
        if (!document.getElementById("booking-form")) return;

        e.preventDefault();
        document.querySelectorAll(".nav-item.open").forEach((n) => n.classList.remove("open"));
        const drawer = document.getElementById("mobileDrawer");
        if (drawer) {
          drawer.classList.remove("open");
          document.body.style.overflow = "";
        }

        if (val) preselectCourseInForm(val);
        if (slug) {
          const target = document.getElementById(`course-${slug}`);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
          }
        }
        scrollToBookingForm(val, null);
      });
    });

    document.querySelectorAll("[data-select-country]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const val = el.getAttribute("data-select-country");
        if (!document.getElementById("booking-form")) return;
        e.preventDefault();
        document.querySelectorAll(".nav-item.open").forEach((n) => n.classList.remove("open"));
        const drawer = document.getElementById("mobileDrawer");
        if (drawer) {
          drawer.classList.remove("open");
          document.body.style.overflow = "";
        }
        scrollToBookingForm(null, val);
      });
    });

    document.querySelectorAll("[data-book-course]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        scrollToBookingForm(btn.getAttribute("data-book-course"), null);
      });
    });
  }

  function initBookingForm() {
    const form = document.getElementById("demoBookingForm");
    if (!form) return;

    const codeSel = document.getElementById("bookCountryCode");
    const phoneInput = document.getElementById("bookPhone");
    const dobInput = document.getElementById("bookDob");
    const statusBox = document.getElementById("bookingFormStatus");

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("book")) preselectCourseInForm(urlParams.get("book"));
    if (urlParams.get("country")) preselectCountryInForm(urlParams.get("country"));

    if (codeSel) {
      function showFullLabels() {
        Array.from(codeSel.options).forEach((opt) => {
          const rule = PHONE_RULES[opt.value];
          if (rule) opt.textContent = rule.label;
        });
      }
      function showShortLabels() {
        Array.from(codeSel.options).forEach((opt) => {
          const rule = PHONE_RULES[opt.value];
          if (rule) opt.textContent = rule.short;
        });
      }
      showShortLabels();
      codeSel.addEventListener("mousedown", showFullLabels);
      codeSel.addEventListener("focus", showFullLabels);
      codeSel.addEventListener("change", showShortLabels);
      codeSel.addEventListener("blur", showShortLabels);
    }

    if (phoneInput) {
      phoneInput.addEventListener("input", () => {
        let digits = phoneInput.value.replace(/\D/g, "");
        if (digits.startsWith("0")) digits = digits.replace(/^0+/, "");
        phoneInput.value = digits;
      });
    }

    if (dobInput) {
      dobInput.addEventListener("keydown", (e) => {
        if (!["Tab", "Escape", "Enter"].includes(e.key)) e.preventDefault();
      });
      dobInput.addEventListener("click", () => {
        if (typeof dobInput.showPicker === "function") {
          try {
            dobInput.showPicker();
          } catch (_) {}
        }
      });
    }

    function setError(field, msgText) {
      field.classList.add("field-invalid");
      const errEl = document.getElementById(`${field.id}Error`);
      if (errEl && msgText) {
        errEl.textContent = msgText;
        errEl.classList.add("visible");
      }
    }

    function clearErrors() {
      form.querySelectorAll(".field-invalid").forEach((el) =>
        el.classList.remove("field-invalid")
      );
      form.querySelectorAll(".field-error-msg.visible").forEach((el) => {
        el.classList.remove("visible");
        el.textContent = "";
      });
      if (statusBox) {
        statusBox.className = "form-status";
        statusBox.textContent = "";
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors();

      const nameEl = document.getElementById("bookName");
      const emailEl = document.getElementById("bookEmail");
      const whoEl = document.getElementById("bookWho");
      const countryEl = document.getElementById("bookCountry");
      const dobEl = document.getElementById("bookDob");
      const courseEl = document.getElementById("bookCourse");

      const requiredFields = [
        { el: nameEl, msg: "Please enter your full name." },
        { el: emailEl, msg: "Please enter a valid email address." },
        { el: whoEl, msg: "Please select who wants to learn." },
        { el: countryEl, msg: "Please select your country." },
        { el: phoneInput, msg: "Please enter your WhatsApp number." },
        { el: dobEl, msg: "Please select date of birth from the calendar." },
        { el: courseEl, msg: "Please select a course." },
      ];

      let firstInvalid = null;

      for (const item of requiredFields) {
        if (!item.el.value.trim()) {
          setError(item.el, item.msg);
          if (!firstInvalid) firstInvalid = item.el;
        }
      }

      if (emailEl.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        setError(emailEl, "Please enter a valid email address.");
        if (!firstInvalid) firstInvalid = emailEl;
      }

      if (phoneInput && codeSel) {
        let digits = phoneInput.value.replace(/\D/g, "").replace(/^0+/, "");
        phoneInput.value = digits;
        const rule = PHONE_RULES[codeSel.value];
        if (digits && rule && !rule.lengths.includes(digits.length)) {
          setError(phoneInput, rule.msg);
          if (!firstInvalid) firstInvalid = phoneInput;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const submitBtn = document.getElementById("bookSubmitBtn");
      const origText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      const rule = PHONE_RULES[codeSel.value] || {};
      const actualCode = rule.code || codeSel.value;
      const dobParts = dobEl.value.split("-");
      const dobFormatted =
        dobParts.length === 3
          ? `${dobParts[2]}/${dobParts[1]}/${dobParts[0]}`
          : dobEl.value;

      const payload = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        learner: whoEl.value,
        country: countryEl.value,
        code: actualCode,
        phone: phoneInput.value.trim(),
        dob: dobFormatted,
        course: courseEl.value,
      };

      try {
        await fetch(GOOGLE_SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify(payload),
        });

        form.reset();
        if (codeSel) {
          codeSel.value = "+92";
          codeSel.dispatchEvent(new Event("change"));
        }
        statusBox.className = "form-status success";
        statusBox.textContent =
          "JazakAllah Khair! Your request has been received. We will contact you soon to confirm your free demo class.";
      } catch (_) {
        statusBox.className = "form-status error";
        statusBox.textContent =
          "Something went wrong while sending your request. Please try again or message us on WhatsApp: 0301 4798314.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Review Category Tabs (Hides full group block + heading when filtered)
     ------------------------------------------------------------------------ */
  function initReviewsTabs() {
    const tabBtns = document.querySelectorAll("[data-review-tab]");
    const groups = document.querySelectorAll("[data-review-group]");
    if (!tabBtns.length || !groups.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-review-tab");
        groups.forEach((grp) => {
          const kind = grp.getAttribute("data-review-group");
          grp.style.display = target === "all" || kind === target ? "block" : "none";
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Leave a Review Form -> WhatsApp Only
     ------------------------------------------------------------------------ */
  function initLeaveReview() {
    const toggleBtn = document.getElementById("toggleReviewFormBtn");
    const panel = document.getElementById("leaveReviewPanel");
    const form = document.getElementById("leaveReviewForm");
    if (!toggleBtn || !panel || !form) return;

    let selectedRating = 5;
    const starBtns = form.querySelectorAll(".star-pick-btn");

    function paintStars(rating) {
      starBtns.forEach((btn) => {
        const val = Number(btn.getAttribute("data-star"));
        btn.classList.toggle("active", val <= rating);
      });
    }
    paintStars(selectedRating);

    starBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRating = Number(btn.getAttribute("data-star"));
        paintStars(selectedRating);
      });
    });

    toggleBtn.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("revName").value.trim();
      const course = document.getElementById("revCourse").value;
      const text = document.getElementById("revText").value.trim();
      const status = document.getElementById("reviewFormStatus");

      if (!course || !text) {
        status.className = "form-status error";
        status.textContent = "Please select your course and write your review.";
        return;
      }

      const starsStr = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);
      const message =
        `Assalamu Alaikum! New Student/Parent Review for Noor ul Iman Islamic Institute:\n` +
        `Name: ${name || "Not provided"}\n` +
        `Course: ${course}\n` +
        `Rating: ${starsStr} (${selectedRating}/5)\n` +
        `Review: ${text}`;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      status.className = "form-status success";
      status.textContent =
        "JazakAllah Khair! WhatsApp has opened with your review. After checking it, we will add it to this page.";
      form.reset();
      selectedRating = 5;
      paintStars(selectedRating);
    });
  }

  /* ------------------------------------------------------------------------
     Read-Only Free Ebooks Viewer Modal (No Download)
     ------------------------------------------------------------------------ */
  function initEbookModal() {
    const openBtn = document.getElementById("openEbookViewerBtn");
    const modal = document.getElementById("ebookModal");
    const closeBtn = document.getElementById("closeEbookModalBtn");
    if (!openBtn || !modal) return;

    const readerBody = modal.querySelector(".ebook-reader-body");
    if (readerBody) {
      readerBody.addEventListener("contextmenu", (e) => e.preventDefault());
    }

    openBtn.addEventListener("click", () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     Course Detail Page Renderer (course.html?course=slug)
     ------------------------------------------------------------------------ */
  function initCourseDetailPage() {
    const mount = document.getElementById("courseDetailMount");
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("course");
    const course = COURSES_DATA.find((c) => c.slug === slug);

    if (!course) {
      mount.innerHTML = `
        <div class="sec bg-cream">
          <div class="container" style="max-width:720px;text-align:center;">
            <span class="eyebrow">COURSE DETAILS</span>
            <h1 style="margin:14px 0 12px;">Course Not Found</h1>
            <p style="color:var(--muted);margin-bottom:24px;">
              This course page does not exist. Please choose a course from the Courses page.
            </p>
            <a href="index.html#courses" class="btn btn-gold">← All Courses</a>
          </div>
        </div>`;
      return;
    }

    document.title = `${course.detailTitle || course.title} — Noor ul Iman Islamic Institute`;

    const glimpseHtml =
      course.glimpseVideos && course.glimpseVideos.length
        ? `
        <section class="sec bg-cream-2">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">COURSE GLIMPSE</span>
              <h2>Watch a Short Glimpse of This Course</h2>
            </div>
            <div class="shorts-grid ${course.glimpseVideos.length === 2 ? "two-cols" : "one-col"}">
              ${course.glimpseVideos
                .map(
                  (vid, idx) => `
                <div class="short-frame-wrap">
                  <iframe
                    src="https://www.youtube.com/embed/${vid}"
                    title="${course.title} Course Glimpse ${idx + 1}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                    loading="lazy">
                  </iframe>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </section>`
        : "";

    mount.innerHTML = `
      <section class="pattern-dark" style="padding:52px 0 58px;">
        <div class="container" style="max-width:940px;">
          <a href="index.html#courses" style="color:var(--gold-2);font-weight:700;font-size:14px;display:inline-block;margin-bottom:16px;">← All Courses</a>
          <div style="margin-bottom:10px;">
            <span class="eyebrow">${course.group.toUpperCase()}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
            <h1 style="color:#ffffff;margin:0;">${course.detailTitle || course.title}</h1>
            <span class="arabic" style="font-size:34px;color:var(--gold-2);">${course.arabic}</span>
          </div>
          <p style="color:#d6cbb8;font-size:17px;margin:16px 0 0;max-width:780px;">
            ${course.detailIntro || course.intro}
          </p>
        </div>
      </section>

      <section class="sec bg-cream">
        <div class="container" style="max-width:980px;">
          <div class="grid-2">
            <div class="card">
              <span class="badge-pill" style="align-self:flex-start;margin-bottom:10px;">CURRICULUM</span>
              <h2>What You Will Learn</h2>
              <ul class="check-list">
                ${course.learnPoints.map((pt) => `<li>${pt}</li>`).join("")}
              </ul>
            </div>

            <div class="card">
              <span class="badge-pill" style="align-self:flex-start;margin-bottom:10px;">SUITABILITY</span>
              <h2>Who Is This Course For?</h2>
              <p style="color:var(--muted);font-size:16px;margin:8px 0 18px;">
                ${course.whoDetail}
              </p>
              <div style="margin-top:auto;padding:14px;border-radius:12px;background:var(--cream);border:1px solid var(--line);font-size:14.5px;">
                <strong>Teachers:</strong> Female teachers for girls, mothers and children — and a qualified Qari for boys and men (Urdu, English &amp; Arabic).
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="sec bg-white">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">OUR TEACHING SYSTEM</span>
            <h2>How Your Classes Work</h2>
          </div>
          <div class="grid-3">
            <div class="card">
              <h3>Live One-to-One</h3>
              <p style="color:var(--muted);margin:0;">Live lessons with your teacher, at times that fit your own time zone.</p>
            </div>
            <div class="card">
              <h3>Recorded Lectures</h3>
              <p style="color:var(--muted);margin:0;">Recorded lectures included, so you can revise any lesson at any time.</p>
            </div>
            <div class="card">
              <h3>Viva &amp; Written Work</h3>
              <p style="color:var(--muted);margin:0;">Regular viva and written work, so your teacher knows exactly what you have learnt.</p>
            </div>
            <div class="card">
              <h3>Daily Ayat with Tajweed</h3>
              <p style="color:var(--muted);margin:0;">Every day you practise an ayat with full Tajweed — small daily steps that build strong recitation.</p>
            </div>
            <div class="card">
              <h3>Teachers You Can Trust</h3>
              <p style="color:var(--muted);margin:0;">Female teachers for girls, mothers and children, and a qualified Qari for boys and men. Teachers can speak Urdu, English and Arabic.</p>
            </div>
            <div class="card">
              <h3>Free Demo First</h3>
              <p style="color:var(--muted);margin:0;">Your first demo class is completely free. You decide after the demo if you want to continue.</p>
            </div>
          </div>
        </div>
      </section>

      ${glimpseHtml}

      <section class="sec bg-cream">
        <div class="container" style="max-width:860px;">
          <div class="card-dark" style="text-align:center;padding:36px 24px;">
            <span class="eyebrow" style="margin-bottom:10px;">STUDENT GUIDE</span>
            <p style="font-family:var(--serif);font-size:20px;color:#ffffff;margin:8px 0 12px;">
              ${course.hadith}
            </p>
            <p style="color:var(--gold-2);font-style:italic;margin:0;">
              ${course.motivation}
            </p>
          </div>
        </div>
      </section>

      <section class="pattern-dark" style="padding:58px 0;text-align:center;">
        <div class="container" style="max-width:720px;">
          <h2 style="color:#ffffff;margin-bottom:10px;">Start with a Free Demo Class</h2>
          <p style="color:#d6cbb8;margin:0 0 24px;">
            Meet your teacher in a live demo class — completely free, nothing to pay.
          </p>
          <a href="index.html?book=${encodeURIComponent(course.selectValue)}#booking-form" class="btn btn-gold">
            Book My Free Demo Class →
          </a>
        </div>
      </section>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDropdowns();
    initMobileDrawer();
    initDropdownActions();
    initBookingForm();
    initReviewsTabs();
    initLeaveReview();
    initEbookModal();
    initCourseDetailPage();
  });
})();
