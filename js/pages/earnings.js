window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var rows = window.SOFI_DATA.quarters.filter(function (row) { return row.dayPct !== null; });
  var canvas = document.getElementById("chart-moves");
  if (!S || !canvas || !rows.length) return;
  var values = rows.map(function (row) { return row.dayPct; });
  S.makeChart(canvas, {
    type: "bar",
    data: {
      labels: rows.map(function (row) { return row.q.replace("20", ""); }),
      datasets: [{
        label: "決算日の騰落率",
        data: values,
        backgroundColor: values.map(function (value) {
          return value >= 0 ? "rgba(62, 224, 162, 0.85)" : "rgba(255, 115, 132, 0.85)";
        })
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: S.baseScales(),
      plugins: { legend: { display: false } }
    }
  });
};
