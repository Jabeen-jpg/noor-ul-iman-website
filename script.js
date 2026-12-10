// Noor ul Iman Islamic Institute — booking form, menus, courses, FAQ

// ---------- BOOKING FORM -> GOOGLE SHEET ----------
var SHEET_URL = "https://script.google.com/macros/s/AKfycbzWvk6TTrem9QvtuQsWVu32lENzMfIKMpSnyRAVJhvtDS0SuJtEbC4d7N3zzI6a-qSW/exec";

// ---------- PHONE DIGITS PER COUNTRY (code ke hisab se) ----------
// Har mulk ka number code ke baad itne digits ka hota hai.
// Shuru ka 0 (jaise Pakistan mein 0301...) khud hat jata hai.
var PHONE_RULES = {
  "+92": { min: 10, max: 10, name: "Pakistan" },
  "+44": { min: 10, max: 10, name: "UK" },
  "+1": { min: 10, max: 10, name: "USA / Canada" },
  "+61": { min: 9, max: 9, name: "Australia" },
  "+33": { min: 9, max: 9, name: "France" },
  "+49": { min: 10, max: 11, name: "Germany" },
  "+31": { min: 9, max: 9, name: "Netherlands" },
  "+966": { min: 9, max: 9, name: "Saudi Arabia" },
  "+971": { min: 9, max: 9, name: "UAE" }
};
function cleanPhone(v) {
  var d = v.replace(/\D/g, "");
  if (d.charAt(0) === "0") { d = d.slice(1); }
  return d;
}
function phoneRule(code) { return PHONE_RULES[code] || { min: 9, max: 11, name: "" }; }

document.getElementById("demoForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var form = this;
  if (!form.checkValidity()) {
    form.classList.add("tried");
    var dobWrap = document.querySelector(".dobwrap");
    var dobInput = document.getElementById("dobDate");
    if (dobWrap && dobInput) { dobWrap.classList.toggle("bad", !dobInput.validity.valid); }
    var bad = form.querySelector(":invalid");
    if (bad) { bad.focus(); }
    return;
  }
  var btn = form.querySelector("button");
  var name = document.getElementById("studentName").value.trim();
  var email = document.getElementById("studentEmail").value.trim();
  var learner = document.getElementById("learnerType").value;
  var country = document.getElementById("studentCountry").value;
  var code = document.getElementById("countryCode").value.trim();
  var phone = cleanPhone(document.getElementById("studentPhone").value);
  var dobParts = document.getElementById("dobDate").value.split("-");
  var dob = dobParts.length === 3 ? dobParts[2] + "/" + dobParts[1] + "/" + dobParts[0] : "";
  var course = document.getElementById("studentCourse").value;
  
// Phone digits check — country code ke hisab se
var rule = phoneRule(code);
var phInput = document.getElementById("studentPhone");
if (phone.length < rule.min || phone.length > rule.max) {
  var err = document.getElementById("bookOk");
  if (!err) {
    err = document.createElement("p");
    err.id = "bookOk";
    form.appendChild(err);
  }
  err.style.cssText = "background:#fdecea;border:1.5px solid #d00;color:#b71c1c;border-radius:10px;padding:12px 14px;margin-top:12px;font-size:14px;text-align:center;display:block";
  err.textContent = rule.min === rule.max
    ? "Please enter a " + rule.min + "-digit number for " + rule.name + " (" + code + ")."
    : "Please enter " + rule.min + " or " + rule.max + " digits for " + rule.name + " (" + code + ").";
  phInput.style.border = "2px solid #d00";
  phInput.style.background = "#fff5f5";
  phInput.focus();
  return;
}

  var ok = document.getElementById("bookOk");
  if (!ok) {
    ok = document.createElement("p");
    ok.id = "bookOk";
    ok.style.cssText = "background:#e7f6ec;border:1.5px solid #2e7d32;color:#1b5e20;border-radius:10px;padding:12px 14px;margin-top:12px;font-size:14px;text-align:center;display:none";
    form.appendChild(ok);
  }
  btn.disabled = true;
  btn.textContent = "Sending…";
  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ name: name, email: email, learner: learner, country: country, code: code, phone: phone, dob: dob, course: course })
  }).then(function () {
    ok.style.cssText = "background:#e7f6ec;border:1.5px solid #2e7d32;color:#1b5e20;border-radius:10px;padding:12px 14px;margin-top:12px;font-size:14px;text-align:center;display:block";
    ok.textContent = "JazakAllah Khair! Your request has been received. We will contact you soon to confirm your free demo class.";
    ok.style.display = "block";
    form.reset();
    btn.disabled = false;
    btn.textContent = "Book My Free Demo Class →";
  }).catch(function () {
    ok.style.cssText = "background:#fdecea;border:1.5px solid #d00;color:#b71c1c;border-radius:10px;padding:12px 14px;margin-top:12px;font-size:14px;text-align:center;display:block";
    ok.textContent = "Sorry — your request could not be sent. Please check your internet and try again.";
    ok.style.display = "block";
    btn.disabled = false;
    btn.textContent = "Book My Free Demo Class →";
  });
});
// ---------- COUNTRY CODE -> auto-focus phone + digits limit ----------
document.getElementById("countryCode").addEventListener("change", function () {
  var ph = document.getElementById("studentPhone");
  var r = phoneRule(this.value);
  ph.maxLength = r.max + 1; // +1 taake shuru ka 0 bhi likha ja sake
  ph.placeholder = (r.min === r.max ? r.min : r.min + " or " + r.max) + " digits";
  ph.focus();
});

// ---------- PHONE INPUT — sirf digits, code ke hisab se limit ----------
(function () {
  var code = document.getElementById("countryCode");
  var ph = document.getElementById("studentPhone");
  if (!code || !ph) { return; }
  var r = phoneRule(code.value);
  ph.maxLength = r.max + 1;
  ph.placeholder = (r.min === r.max ? r.min : r.min + " or " + r.max) + " digits";
  ph.addEventListener("input", function () {
    var d = ph.value.replace(/\D/g, "");
    if (d !== ph.value) { ph.value = d; }
    ph.style.border = "";
    ph.style.background = "";
  });
})();

// ---------- DROPDOWN MENUS (Courses / Countries) ----------
function setupDropdown(btnId, menuId) {
var btn = document.getElementById(btnId);
var parent = btn.parentElement;
btn.addEventListener("click", function (e) {
e.preventDefault();
var wasOpen = parent.classList.contains("open");
document.querySelectorAll(".dropdown").forEach(function (x) { x.classList.remove("open"); });
if (!wasOpen) { parent.classList.add("open"); }
});
document.getElementById(menuId).addEventListener("click", function (e) {
if (e.target.tagName !== "A") { return; }
parent.classList.remove("open");
if (e.target.classList.contains("course-item")) {
document.getElementById("studentCourse").value = e.target.getAttribute("data-course") || e.target.textContent.trim();
}
if (e.target.classList.contains("country-item")) {
document.getElementById("studentCountry").value = e.target.textContent.trim();
}
});
}
setupDropdown("coursesBtn", "coursesMenu");
setupDropdown("countriesBtn", "countriesMenu");
setupDropdown("competitionsBtn", "competitionsMenu");
document.addEventListener("click", function (e) {
if (!e.target.closest(".dropdown")) {
document.querySelectorAll(".dropdown").forEach(function (x) { x.classList.remove("open"); });
}
});

// ---------- COURSE CARD BUTTONS ----------
document.querySelectorAll(".cbtn").forEach(function (b) {
b.addEventListener("click", function () {
document.getElementById("studentCourse").value = b.getAttribute("data-course");
document.getElementById("demoForm").scrollIntoView({ behavior: "smooth", block: "center" });
});
});

// ---------- FAQ ----------
document.querySelectorAll(".faq-q").forEach(function (q) {
q.addEventListener("click", function () {
q.nextElementSibling.classList.toggle("open");
});
});

// ---------- SEARCH (top search icon) ----------
(function () {
var bar = document.getElementById("searchBar");
var input = document.getElementById("searchInput");
var results = document.getElementById("searchResults");
if (!bar) { return; }
var targets = [];
document.querySelectorAll("#courses .card h3").forEach(function (h) {
targets.push({ label: h.textContent.trim(), kind: "Course", el: h.closest(".card") });
});
[["About Us", "about"], ["Our Courses", "courses"], ["Fees", "fees"], ["Student Reviews", "reviews"], ["Blog", "blog"], ["Contact Us", "contact"], ["FAQ", "faq"], ["Book Free Demo Class", "book"]].forEach(function (x) {
var el = document.getElementById(x[1]);
if (el) { targets.push({ label: x[0], kind: "Page", el: el }); }
});
function closeSearch() { bar.classList.remove("open"); input.value = ""; results.innerHTML = ""; }
document.getElementById("searchBtn").addEventListener("click", function () {
bar.classList.toggle("open");
if (bar.classList.contains("open")) { input.focus(); }
});
document.getElementById("searchClose").addEventListener("click", closeSearch);
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeSearch(); } });
input.addEventListener("input", function () {
var q = input.value.trim().toLowerCase();
results.innerHTML = "";
if (q.length < 2) { return; }
var found = targets.filter(function (x) { return x.label.toLowerCase().indexOf(q) !== -1; }).slice(0, 8);
if (!found.length) { results.innerHTML = '<div class="search-nothing">Kuch nahi mila — koi aur lafz likh kar dekho.</div>'; return; }
found.forEach(function (x) {
var a = document.createElement("a");
a.href = "#";
a.innerHTML = "<small>" + x.kind + " · </small>" + x.label;
a.addEventListener("click", function (ev) {
ev.preventDefault();
closeSearch();
x.el.scrollIntoView({ behavior: "smooth", block: "start" });
});
results.appendChild(a);
});
});
})();

// ---------- DATE PICKER — gold icon opens the calendar ----------
(function () {
var wrap = document.querySelector(".dobwrap");
var dob = document.getElementById("dobDate");
if (!wrap || !dob) { return; }
wrap.addEventListener("click", function (e) {
if (e.target !== dob && dob.showPicker) { dob.showPicker(); }
});
})();

// ---------- PRESELECT COURSE FROM URL (?course=slug) ----------
(function () {
var params = new URLSearchParams(window.location.search);
var slug = params.get("course");
if (!slug) { return; }
var map = {"noorani-qaida":"Noorani Qaida","basic-tajweed":"Basic Tajweed","advanced-tajweed":"Advanced Tajweed","nazra":"Nazra","namaz":"Namaz","masnoon-duas":"Masnoon Duas","azkar-hifz":"Azkar Hifz","surah-kahaf":"Surah Kahaf","surah-mulk":"Surah Mulk","asma-ul-husna":"Asma Ul Husna","40-ahadees":"40 Ahadees","seerah-lectures":"Seerah Lectures","teacher-training":"Teacher Training","social-training":"Social Training","video-editing":"Video Editing"};
var sel = document.getElementById("studentCourse");
if (map[slug] && sel) { sel.value = map[slug]; }
})();

// ---------- LEAVE A REVIEW (stars + WhatsApp) ----------
(function () {
var btn = document.getElementById("reviewBtn");
var box = document.getElementById("reviewBox");
var form = document.getElementById("reviewForm");
if (!btn || !box || !form) { return; }
var stars = document.getElementById("revStars");
var rating = 0;
btn.addEventListener("click", function () {
var open = box.style.display === "block";
box.style.display = open ? "none" : "block";
btn.textContent = open ? "★ Leave a Review" : "✕ Close Review Form";
if (!open) { box.scrollIntoView({ behavior: "smooth", block: "center" }); }
});
stars.querySelectorAll("button").forEach(function (s) {
s.addEventListener("click", function () {
rating = parseInt(s.getAttribute("data-v"), 10);
stars.querySelectorAll("button").forEach(function (x) {
x.classList.toggle("on", parseInt(x.getAttribute("data-v"), 10) <= rating);
});
stars.classList.remove("bad");
});
});
form.addEventListener("submit", function (e) {
e.preventDefault();
if (rating === 0) { stars.classList.add("bad"); }
if (!form.checkValidity() || rating === 0) {
form.classList.add("tried");
var bad = form.querySelector(":invalid");
if (bad) { bad.focus(); }
return;
}
var msg = "Assalamu Alaikum, I want to leave a review for Noor ul Iman Islamic Institute." +
"\nName: " + document.getElementById("revName").value.trim() +
"\nCourse: " + document.getElementById("revCourse").value +
"\nRating: " + rating + "/5 stars" +
"\nReview: " + document.getElementById("revText").value.trim();
window.open("https://wa.me/923014798314?text=" + encodeURIComponent(msg), "_blank");
});
})();

// ---------- MOBILE MENU ----------
var menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    document.querySelector("header nav").classList.toggle("open");
  });
  document.querySelectorAll("header nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!a.classList.contains("dropbtn")) {
        document.querySelector("header nav").classList.remove("open");
      }
    });
  });
}
// ---------- COUNTRY CODE — band: chhota (PAK +92), khula: pooray naam ----------
(function () {
  var code = document.getElementById("countryCode");
  if (!code) { return; }
  var shorts = ["AUS +61", "CAN +1", "FRA +33", "GER +49", "NET +31", "PAK +92", "SAU +966", "UAE +971", "UK +44", "USA +1"];
  var fulls = ["Australia (+61)", "Canada (+1)", "France (+33)", "Germany (+49)", "Netherlands (+31)", "Pakistan (+92)", "Saudi Arabia (+966)", "United Arab Emirates (+971)", "United Kingdom (+44)", "United States (+1)"];
  function showShort() { for (var i = 0; i < code.options.length; i++) { code.options[i].text = shorts[i]; } }
  function showFull() { for (var i = 0; i < code.options.length; i++) { code.options[i].text = fulls[i]; } }
  code.addEventListener("mousedown", showFull);
  code.addEventListener("focus", showFull);
  code.addEventListener("blur", showShort);
  code.addEventListener("change", showShort);
})();