window.SOFI_PAGE = function () {
  var S = window.SOFI;
  var D = window.SOFI_DATA;
  if (!S || !D || !window.Chart) return;
  var rows = D.quarters;
  var labels = rows.map(function (row) { return row.q.replace("20", "") });
  var c = S.colors;

  function line(id, datasets, yTitle) {
    var canvas = document.getElementById(id);
    if (!canvas) return;
    var scales = S.baseScales();
    if (yTitle) scales.y.title = { display: true, text: yTitle };
    S.makeChart(canvas, {
      type: "line",
      data: { labels: labels, datasets: datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        scales: scales,
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  function ds(label, data, color, fill) {
    return {
      label: label,
      data: data,
      borderColor: color,
      backgroundColor: fill || color,
      tension: 0.25,
      spanGaps: false,
      pointRadius: 2,
      borderWidth: 2
    };
  }

  line("chart-revenue", [
    ds("GAAP売上", S.series(rows, "gaap"), c.cyan),
    ds("調整後売上", S.series(rows, "adj"), c.gold)
  ], "百万ドル");

  line("chart-members", [ds("会員", S.series(rows, "members", 1e6), c.teal)], "百万人");
  line("chart-products", [ds("商品", S.series(rows, "products", 1e6), c.indigo)], "百万");
  line("chart-deposits", [ds("預金", S.series(rows, "deposits"), c.mint)], "十億ドル");
  line("chart-profit", [
    ds("調整後EBITDA", S.series(rows, "ebitda"), c.cyan),
    ds("純利益", S.series(rows, "ni"), c.coral)
  ], "百万ドル");
  line("chart-nim", [ds("NIM", S.series(rows, "nim"), c.gold)], "%");
  line("chart-chargeoff", [ds("個人ローン年率償却率", S.series(rows, "chargeoff"), c.coral)], "%");
  line("chart-marketing", [ds("販売・マーケティング費", S.series(rows, "sm"), c.indigo)], "百万ドル");

  var eps = document.getElementById("chart-eps");
  if (eps) {
    var epsData = S.series(rows, "eps");
    S.makeChart(eps, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          label: "希薄化EPS",
          data: epsData,
          backgroundColor: epsData.map(function (value) {
            if (value === null) return "transparent";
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
  }

  var orig = document.getElementById("chart-orig");
  if (orig) {
    S.makeChart(orig, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          ds("個人", S.series(rows, "personal"), "rgba(0, 162, 199, 0.85)"),
          ds("学生", S.series(rows, "student"), "rgba(122, 223, 255, 0.8)"),
          ds("住宅", S.series(rows, "home"), "rgba(246, 196, 83, 0.85)")
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: Object.assign(S.baseScales(), { x: Object.assign(S.baseScales().x, { stacked: true }), y: Object.assign(S.baseScales().y, { stacked: true, title: { display: true, text: "百万ドル" } }) }),
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  var seg = document.getElementById("chart-segments");
  if (seg) {
    var segs = D.segments;
    S.makeChart(seg, {
      type: "bar",
      data: {
        labels: segs.map(function (row) { return row.q.replace("20", ""); }),
        datasets: [
          ds("Lending", segs.map(function (row) { return row.lending; }), "rgba(0, 162, 199, 0.9)"),
          ds("Financial Services", segs.map(function (row) { return row.fs; }), "rgba(62, 224, 162, 0.85)"),
          ds("Tech Platform", segs.map(function (row) { return row.tech; }), "rgba(246, 196, 83, 0.9)")
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: S.baseScales(),
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  var fdicRows = D.fdic.slice().reverse();
  var fdicLabels = fdicRows.map(function (row) { return row.date.slice(0, 4) + "-" + row.date.slice(4, 6); });
  var bank = document.getElementById("chart-bank");
  if (bank) {
    S.makeChart(bank, {
      type: "line",
      data: {
        labels: fdicLabels,
        datasets: [
          ds("総資産", fdicRows.map(function (row) { return row.assets / 1e6; }), c.cyan),
          ds("ブローカー預金", fdicRows.map(function (row) { return row.brokered / 1e6; }), c.coral)
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        scales: S.baseScales(),
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  var cet = document.getElementById("chart-cet1");
  if (cet) {
    S.makeChart(cet, {
      type: "line",
      data: {
        labels: fdicLabels,
        datasets: [ds("CET1", fdicRows.map(function (row) {
          return row.cet1 && row.cet1 < 40 ? row.cet1 : null;
        }), c.gold)]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: S.baseScales(),
        plugins: { legend: { display: false } }
      }
    });
  }
};
