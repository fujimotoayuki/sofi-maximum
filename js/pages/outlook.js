window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var canvas = document.getElementById("chart-outlook");
  if (!S || !window.Chart || !canvas) return;

  var labels = ["6倍", "9倍", "13.4倍", "23.8倍"];
  var mults = [6, 9, 12.04 / 0.9, 23.8];
  var bear = 0.7069;
  var base = 0.9;
  var bull = 0.9744;

  function prices(eps) {
    return mults.map(function (m) {
      return Math.round(eps * m * 100) / 100;
    });
  }

  var scales = S.baseScales();
  scales.y.beginAtZero = true;
  scales.y.title = { display: true, text: "ドル（推計）" };

  S.makeChart(canvas, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          type: "bar",
          label: "弱気 2027 EPS $0.707",
          data: prices(bear),
          backgroundColor: "rgba(255, 115, 132, 0.78)",
          borderRadius: 6
        },
        {
          type: "bar",
          label: "基準 2027 EPS $0.90",
          data: prices(base),
          backgroundColor: "rgba(122, 223, 255, 0.82)",
          borderRadius: 6
        },
        {
          type: "bar",
          label: "強気 2027 EPS $0.974",
          data: prices(bull),
          backgroundColor: "rgba(62, 224, 162, 0.82)",
          borderRadius: 6
        },
        {
          type: "line",
          label: "12/15終値 $12.04",
          data: [12.04, 12.04, 12.04, 12.04],
          borderColor: S.colors.white,
          pointRadius: 0,
          borderWidth: 1.5,
          borderDash: [5, 4]
        },
        {
          type: "line",
          label: "TBV $7.48（9/30）",
          data: [7.48, 7.48, 7.48, 7.48],
          borderColor: S.colors.gold,
          pointRadius: 0,
          borderWidth: 1.5,
          borderDash: [2, 3]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: scales
    }
  });
};
