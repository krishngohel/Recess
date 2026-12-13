// Two small touches: sections ease in once as they reach the screen, and the Today card
// ticks through the four subjects before Recess opens. Without script, or with reduced
// motion, everything is shown in its final state.
(function () {
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (calm || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("seen"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  reveals.forEach(function (el) { io.observe(el); });

  var card = document.getElementById("today");
  if (!card) return;
  var rows = card.querySelectorAll("li");
  var count = card.querySelector("[data-count]");
  var title = card.querySelector("[data-gate-title]");
  var text = card.querySelector("[data-gate-text]");
  var openTitle = title.textContent, openText = text.textContent;
  card.classList.remove("is-open");
  rows.forEach(function (li) { li.classList.remove("done"); li.querySelector(".tally").textContent = "0 / 10"; });
  count.textContent = "0";
  title.textContent = "Game Zone is locked";
  text.textContent = "Finish a section in each subject.";
  var i = 0;
  function next() {
    if (i < rows.length) {
      rows[i].classList.add("done");
      rows[i].querySelector(".tally").textContent = "10 / 10";
      i += 1;
      count.textContent = String(i);
      setTimeout(next, i < rows.length ? 520 : 700);
    } else {
      card.classList.add("is-open");
      title.textContent = openTitle;
      text.textContent = openText;
    }
  }
  setTimeout(next, 900);
})();
