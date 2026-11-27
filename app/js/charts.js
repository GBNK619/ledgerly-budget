// LEDGERLY — charts, drawn as inline SVG from the same numbers the
// dashboard shows. Two pure functions: give them data, get back an SVG
// string. No library, no canvas, no network.

(function () {
  'use strict';

  function money(n) {
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  // A donut of spending per category. Each slice is a circle with a thick
  // stroke; dasharray shows only that category's share of the ring and the
  // offset walks each slice to where the previous one ended. The ring is
  // rotated so the first slice starts at the top.
  function donutSVG(entries, totalSpent) {
    var size = 220;
    var radius = 84;
    var circumference = 2 * Math.PI * radius;
    var center = size / 2;
    var walked = 0;
    var slices = '';

    entries.forEach(function (entry) {
      if (entry.spent <= 0) return;
      var share = entry.spent / totalSpent;
      var length = share * circumference;
      slices +=
        '<circle cx="' + center + '" cy="' + center + '" r="' + radius + '"' +
        ' fill="none" stroke="' + entry.color + '" stroke-width="26"' +
        ' stroke-dasharray="' + Math.max(length - 2, 0.5) + ' ' + circumference + '"' +
        ' stroke-dashoffset="' + (-walked) + '"' +
        ' transform="rotate(-90 ' + center + ' ' + center + ')">' +
        '<title>' + entry.name + ': ' + money(entry.spent) + '</title></circle>';
      walked += length;
    });

    return (
      '<svg class="donut" viewBox="0 0 ' + size + ' ' + size + '" role="img" ' +
      'aria-label="Donut chart of spending by category">' +
      '<circle cx="' + center + '" cy="' + center + '" r="' + radius + '" fill="none" ' +
      'stroke="#e8e4da" stroke-width="26"></circle>' +
      slices +
      '<text x="' + center + '" y="' + (center - 8) + '" class="donut-total">' + money(totalSpent) + '</text>' +
      '<text x="' + center + '" y="' + (center + 16) + '" class="donut-label">spent so far</text>' +
      '</svg>'
    );
  }

  // Grouped bars: income vs spending for each of the last six months.
  // Bars scale to the largest value in the set; every bar carries its
  // figure above it so the chart reads without hovering.
  function cashflowSVG(cashflow) {
    var width = 600;
    var height = 250;
    var baseline = 208;
    var top = 26;
    var max = 0;
    cashflow.forEach(function (m) {
      max = Math.max(max, m.income, m.spent);
    });
    var groupWidth = width / cashflow.length;
    var barWidth = 26;
    var parts = '';

    cashflow.forEach(function (m, i) {
      var groupX = i * groupWidth + groupWidth / 2;
      var incomeH = Math.round(((baseline - top) * m.income) / max);
      var spentH = Math.round(((baseline - top) * m.spent) / max);
      var incomeX = groupX - barWidth - 3;
      var spentX = groupX + 3;
      parts +=
        '<rect x="' + incomeX + '" y="' + (baseline - incomeH) + '" width="' + barWidth + '" height="' + incomeH + '" rx="3" fill="#4c9a6c"></rect>' +
        '<rect x="' + spentX + '" y="' + (baseline - spentH) + '" width="' + barWidth + '" height="' + spentH + '" rx="3" fill="#c65d4e"></rect>' +
        '<text x="' + (incomeX + barWidth / 2) + '" y="' + (baseline - incomeH - 6) + '" class="bar-value">' + money(m.income) + '</text>' +
        '<text x="' + (spentX + barWidth / 2) + '" y="' + (baseline - spentH - 6) + '" class="bar-value">' + money(m.spent) + '</text>' +
        '<text x="' + groupX + '" y="' + (baseline + 20) + '" class="bar-month">' + m.month + '</text>';
    });

    return (
      '<svg class="bars" viewBox="0 0 ' + width + ' ' + height + '" role="img" ' +
      'aria-label="Bar chart of income versus spending, last six months">' +
      '<line x1="0" y1="' + baseline + '" x2="' + width + '" y2="' + baseline + '" stroke="#cfc9ba" stroke-width="1"></line>' +
      parts +
      '</svg>'
    );
  }

  window.LedgerlyCharts = { donutSVG: donutSVG, cashflowSVG: cashflowSVG, money: money };
})();
