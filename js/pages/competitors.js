window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var rows = window.SOFI_DATA.valuation;
  var canvas = document.getElementById("chart-fpe");
  if (!S || !canvas) return;
  S.makeChart(canvas, {
    type: "bar",
    data: {
      labels: rows.map(function (row) { return row.ticker; }),
      datasets: [{
        label: "予想PER",
        data: rows.map(function (row) { return row.fpe; }),
        backgroundColor: rows.map(function (row) {
          return row.ticker === "SOFI" ? "#7adfff" : "rgba(142, 162, 255, 0.7)";
        })
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      scales: S.baseScales(),
      plugins: { legend: { display: false } }
    }
  });
};
