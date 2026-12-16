window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var rows = window.SOFI_DATA.shortInterest;
  var canvas = document.getElementById("chart-short");
  if (!S || !canvas) return;
  var scales = S.baseScales();
  scales.y1 = { position: "right", grid: { drawOnChartArea: false }, title: { display: true, text: "日数" } };
  scales.y.title = { display: true, text: "百万株" };
  S.makeChart(canvas, {
    type: "bar",
    data: {
      labels: rows.map(function (row) { return row.date.slice(2); }),
      datasets: [
        { type: "bar", label: "空売り残高", data: rows.map(function (row) { return row.shares; }), backgroundColor: "rgba(255, 115, 132, 0.75)", yAxisID: "y" },
        { type: "line", label: "解消日数", data: rows.map(function (row) { return row.days; }), borderColor: "#f6c453", backgroundColor: "#f6c453", yAxisID: "y1", tension: 0.25, pointRadius: 3 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: scales,
      plugins: { legend: { position: "bottom" } }
    }
  });
};
