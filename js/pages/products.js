window.SOFI_PAGE = function () {
  var buttons = document.querySelectorAll("[data-pillar-filter]");
  var cards = document.querySelectorAll(".catalog [data-pillar]");
  var rows = document.querySelectorAll("#rate-body tr");
  var count = document.querySelector("[data-catalog-count]");

  function apply(pillar) {
    var n = 0;
    cards.forEach(function (card) {
      var show = pillar === "all" || card.getAttribute("data-pillar") === pillar;
      card.hidden = !show;
      if (show) n += 1;
    });
    rows.forEach(function (row) {
      row.hidden = !(pillar === "all" || row.getAttribute("data-pillar") === pillar);
    });
    if (count) count.textContent = n + "件";
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-pillar-filter") === pillar ? "true" : "false");
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-pillar-filter"));
    });
  });
  apply("all");
};
