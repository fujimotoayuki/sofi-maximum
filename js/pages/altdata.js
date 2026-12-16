window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var D = window.SOFI_DATA;
  if (!S || !D) return;
  var web = document.getElementById("chart-web");
  if (web) {
    S.makeChart(web, {
      type: "bar",
      data: {
        labels: D.webVisits.map(function (row) { return row.name.replace(".com", ""); }),
        datasets: [{
          label: "月間訪問（百万）",
          data: D.webVisits.map(function (row) { return row.visits; }),
          backgroundColor: D.webVisits.map(function (row) {
            return row.name === "sofi.com" ? "#7adfff" : "rgba(0, 162, 199, 0.55)";
          })
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: "y", scales: S.baseScales(), plugins: { legend: { display: false } } }
    });
  }
  var cfpb = document.getElementById("chart-cfpb");
  if (cfpb) {
    S.makeChart(cfpb, {
      type: "bar",
      data: {
        labels: D.cfpbAnnual.map(function (row) { return row.name; }),
        datasets: [
          { label: "2024", data: D.cfpbAnnual.map(function (row) { return row.y2024; }), backgroundColor: "rgba(142, 162, 255, 0.7)" },
          { label: "2025", data: D.cfpbAnnual.map(function (row) { return row.y2025; }), backgroundColor: "rgba(0, 162, 199, 0.75)" },
          { label: "2026（12/16まで）", data: D.cfpbAnnual.map(function (row) { return row.y2026; }), backgroundColor: "rgba(255, 115, 132, 0.8)" }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: S.baseScales(), plugins: { legend: { position: "bottom" } } }
    });
  }
  var q = document.getElementById("chart-cfpb-q");
  if (q) {
    S.makeChart(q, {
      type: "line",
      data: {
        labels: D.cfpbSofiQ.map(function (row) { return row.q.replace("20", ""); }),
        datasets: [{ label: "SoFiの苦情件数", data: D.cfpbSofiQ.map(function (row) { return row.n; }), borderColor: "#ff7384", backgroundColor: "rgba(255, 115, 132, 0.15)", fill: true, tension: 0.25, pointRadius: 3 }]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: S.baseScales(), plugins: { legend: { display: false } } }
    });
  }
};
