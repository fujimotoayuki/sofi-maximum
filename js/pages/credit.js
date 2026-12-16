window.SOFI_PAGE = function () {
  var S = window.SOFI;
  if (!S || !window.Chart) return;
  var canvas = document.getElementById("chart-nco-history");
  if (!canvas) return;

  var labels = [
    "21Q1", "21Q2", "21Q3", "22Q1", "22Q2", "22Q3",
    "23Q1", "23Q2", "23Q3", "23Q4", "24Q1",
    "24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4",
    "26Q1", "26Q2", "26Q3"
  ];
  var filing = [1.69, 1.20, 0.60, 1.04, 1.25, 1.95, 2.97, 2.94, 3.44, 3.98, 3.5, null, null, null, null, null, null, null, null, null];
  var headline = [null, null, null, null, null, null, null, null, null, null, null, 3.52, 3.37, 3.31, 2.83, 2.6, 2.8, 3.03, 2.62, 2.26];
  var student = [0.33, 0.22, 0.35, 0.27, 0.28, 0.33, 0.34, 0.42, 0.38, 0.59, null, null, null, null, null, null, null, null, null, null];

  var scales = S.baseScales();
  scales.y.title = { display: true, text: "%" };
  S.makeChart(canvas, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "10-Q / 10-K の年率償却率",
          data: filing,
          borderColor: S.colors.coral,
          backgroundColor: S.colors.coral,
          tension: 0.2,
          spanGaps: false,
          pointRadius: 3,
          borderWidth: 2
        },
        {
          label: "決算見出し（2024Q3以降）",
          data: headline,
          borderColor: S.colors.cyan,
          backgroundColor: S.colors.cyan,
          tension: 0.2,
          spanGaps: false,
          pointRadius: 3,
          borderWidth: 2
        },
        {
          label: "学生ローン（届出がある期）",
          data: student,
          borderColor: S.colors.gold,
          backgroundColor: S.colors.gold,
          tension: 0.2,
          spanGaps: false,
          pointRadius: 2,
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      scales: scales,
      plugins: { legend: { position: "bottom" } }
    }
  });
};
