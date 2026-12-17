(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var rail = document.getElementById("rail");
    var backdrop = document.getElementById("backdrop");
    if (!toggle || !rail || !backdrop) return;

    function sync() {
      var mobile = window.innerWidth < 980;
      var open = rail.classList.contains("open");
      rail.inert = mobile && !open;
      backdrop.hidden = !open || !mobile;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = mobile && open ? "hidden" : "";
    }
    function close() {
      rail.classList.remove("open");
      sync();
    }
    function open() {
      rail.classList.add("open");
      sync();
      var current = rail.querySelector('[aria-current="page"]');
      if (current) current.focus();
    }
    toggle.addEventListener("click", function () {
      if (rail.classList.contains("open")) close();
      else open();
    });
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    rail.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth < 980) close();
      });
    });
    window.addEventListener("resize", sync);
    sync();
  }

  function initCount() {
    if (reduce) return;
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var end = Number(el.getAttribute("data-count"));
        var decimals = Number(el.getAttribute("data-decimals") || "0");
        var prefix = el.getAttribute("data-prefix") || "";
        var suffix = el.getAttribute("data-suffix") || "";
        var start = performance.now();
        var dur = 900;
        function frame(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          var val = end * eased;
          el.textContent = prefix + val.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          }) + suffix;
          if (t < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { obs.observe(n); });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-for]").forEach(function (bar) {
      var body = document.querySelector(bar.getAttribute("data-filter-for"));
      if (!body) return;
      var count = bar.querySelector("[data-filter-count]");
      function apply() {
        var rules = {};
        bar.querySelectorAll("[data-filter]").forEach(function (el) {
          rules[el.getAttribute("data-filter")] = el.value.trim().toLowerCase();
        });
        var n = 0;
        body.querySelectorAll("tr").forEach(function (tr) {
          var show = true;
          Object.keys(rules).forEach(function (key) {
            if (!rules[key]) return;
            var val = (tr.getAttribute("data-" + key) || "").toLowerCase();
            if (key === "q") {
              if (val.indexOf(rules[key]) === -1 && (tr.getAttribute("data-name") || "").toLowerCase().indexOf(rules[key]) === -1) show = false;
            } else if (val !== rules[key]) show = false;
          });
          tr.hidden = !show;
          if (show) n += 1;
        });
        if (count) count.textContent = n + "件";
      }
      bar.addEventListener("input", apply);
      bar.addEventListener("change", apply);
      apply();
    });
  }

  function cellValue(tr, index) {
    var cell = tr.children[index];
    if (!cell) return "";
    var raw = cell.getAttribute("data-value");
    if (raw === null || raw === "") {
      raw = cell.textContent.replace(/[,$%×]/g, "").trim();
    }
    if (raw === "—" || raw === "-" || raw === "n/a" || raw === "") return null;
    var num = Number(raw);
    return Number.isFinite(num) ? num : raw.toLowerCase();
  }

  function initSort() {
    document.querySelectorAll("table.sortable").forEach(function (table) {
      var headers = table.querySelectorAll("thead th button");
      headers.forEach(function (btn) {
        var index = btn.parentElement.cellIndex;
        btn.setAttribute("aria-sort", "none");
        btn.addEventListener("click", function () {
          var tbody = table.querySelector("tbody");
          var rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
          var dir = btn.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
          headers.forEach(function (other) { other.setAttribute("aria-sort", "none"); });
          btn.setAttribute("aria-sort", dir);
          rows.sort(function (a, b) {
            var av = cellValue(a, index);
            var bv = cellValue(b, index);
            if (av === null && bv === null) return 0;
            if (av === null) return 1;
            if (bv === null) return -1;
            var cmp = 0;
            if (typeof av === "number" && typeof bv === "number") cmp = av - bv;
            else cmp = String(av).localeCompare(String(bv), "ja");
            return dir === "ascending" ? cmp : -cmp;
          });
          rows.forEach(function (row) { tbody.appendChild(row); });
        });
      });
    });
  }

  function chartDefaults() {
    if (!window.Chart) return;
    Chart.defaults.color = "#b7c6da";
    Chart.defaults.borderColor = "rgba(154, 196, 220, 0.14)";
    Chart.defaults.font.family = '"Noto Sans JP", Inter, sans-serif';
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.tooltip.backgroundColor = "#0c1426";
    Chart.defaults.plugins.tooltip.borderColor = "rgba(122, 223, 255, 0.35)";
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.titleColor = "#fff";
    Chart.defaults.plugins.tooltip.bodyColor = "#d5e4f2";
  }

  function baseScales() {
    return {
      x: { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, grid: { display: false } },
      y: { grid: { color: "rgba(154, 196, 220, 0.1)" }, ticks: { maxTicksLimit: 6 } }
    };
  }

  function makeChart(canvas, config) {
    if (!window.Chart || !canvas) return null;
    chartDefaults();
    return new Chart(canvas, config);
  }

  function series(rows, key, div) {
    return rows.map(function (row) {
      var v = row[key];
      if (v === null || v === undefined || v === "") return null;
      return div ? v / div : v;
    });
  }

  window.SOFI = {
    makeChart: makeChart,
    baseScales: baseScales,
    series: series,
    colors: {
      teal: "#00a2c7",
      cyan: "#7adfff",
      gold: "#f6c453",
      mint: "#3ee0a2",
      coral: "#ff7384",
      indigo: "#8ea2ff",
      white: "#f3f7fb"
    }
  };

  function initReveal() {
    var targets = document.querySelectorAll(".rv, figure.chart, .pmeter, .kpis, .kpi-grid, .q4strip");
    if (!targets.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { obs.observe(el); });
  }

  function boot() {
    initNav();
    initReveal();
    initCount();
    initFilters();
    initSort();
    if (typeof window.SOFI_PAGE === "function") window.SOFI_PAGE();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
