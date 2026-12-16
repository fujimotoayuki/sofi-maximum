window.SOFI_PAGE = function () {
  var host = document.getElementById("spark");
  var data = window.SOFI_DATA;
  if (!host || !data) return;
  var rows = data.quarters.filter(function (row) { return row.adj !== null; });
  var values = rows.map(function (row) { return row.adj; });
  var min = Math.min.apply(null, values);
  var max = Math.max.apply(null, values);
  var w = 640;
  var h = 88;
  var pad = 6;
  var coords = values.map(function (value, i) {
    var x = pad + (i * (w - pad * 2)) / Math.max(1, values.length - 1);
    var y = pad + (1 - (value - min) / (max - min || 1)) * (h - pad * 2);
    return x.toFixed(1) + "," + y.toFixed(1);
  });
  var last = rows[rows.length - 1];
  host.innerHTML =
    '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="調整後売上の四半期推移。直近は' + last.q + 'の' + last.adj + '百万ドル">'+
    '<polyline fill="none" stroke="#7adfff" stroke-width="2.5" points="' + coords.join(" ") + '"/>'+
    '</svg>';
};
