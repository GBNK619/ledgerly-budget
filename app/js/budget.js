// LEDGERLY — the budget maths and the dashboard.
//
// Everything the household sees about "are we on track" is computed here
// from the live transaction list: add or delete an expense anywhere and the
// dashboard, the donut and the category bars all move together.

(function () {
  'use strict';

  var data = window.LedgerlyData;
  var charts = window.LedgerlyCharts;

  function money(n) {
    return charts.money(n);
  }

  function moneyCents(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Spent per category, straight from the transactions.
  function spentByCategory(state) {
    var totals = {};
    data.categories.forEach(function (c) { totals[c.id] = 0; });
    state.transactions.forEach(function (t) {
      if (totals[t.category] !== undefined) totals[t.category] += t.amount;
    });
    return totals;
  }

  // The month in one object: plan vs actual, what is left, savings rate.
  function monthTotals(state) {
    var spentMap = spentByCategory(state);
    var spent = 0;
    var planned = 0;
    data.categories.forEach(function (c) {
      spent += spentMap[c.id];
      planned += c.budget;
    });
    var left = data.income - spent;
    return {
      income: data.income,
      spent: spent,
      planned: planned,
      left: left,
      savingsRate: data.income > 0 ? Math.round((left / data.income) * 100) : 0,
      spentMap: spentMap,
    };
  }

  function categoryRows(state) {
    var totals = monthTotals(state);
    return data.categories.map(function (c) {
      var spent = totals.spentMap[c.id];
      return {
        id: c.id, name: c.name, color: c.color,
        budget: c.budget, spent: spent, left: c.budget - spent,
        pct: c.budget > 0 ? Math.min(Math.round((spent / c.budget) * 100), 100) : 0,
        over: spent > c.budget,
      };
    });
  }

  function renderDashboard(state) {
    var totals = monthTotals(state);
    var rows = categoryRows(state);

    document.getElementById('sum-income').textContent = money(totals.income);
    document.getElementById('sum-spent').textContent = money(totals.spent);
    document.getElementById('sum-left').textContent = money(totals.left);
    document.getElementById('sum-rate').textContent = totals.savingsRate + '%';
    document.getElementById('sum-spent-note').textContent =
      'of ' + money(totals.planned) + ' planned across ' + data.categories.length + ' categories';
    document.getElementById('sum-left-note').textContent =
      totals.left >= 0 ? 'still unspent this month' : 'over the month\u2019s income';

    var cards = rows.map(function (r) {
      var barClass = r.over ? 'bar-fill over' : 'bar-fill';
      var status = r.over
        ? money(-r.left) + ' over budget'
        : money(r.left) + ' left';
      return (
        '<article class="cat-card">' +
        '<header><span class="dot" style="background:' + r.color + '"></span>' +
        '<h3>' + r.name + '</h3><span class="cat-status' + (r.over ? ' over' : '') + '">' + status + '</span></header>' +
        '<p class="cat-figures"><strong>' + money(r.spent) + '</strong> of ' + money(r.budget) + '</p>' +
        '<div class="bar"><div class="' + barClass + '" style="width:' + r.pct + '%;background:' + (r.over ? '#c0392b' : r.color) + '"></div></div>' +
        '</article>'
      );
    }).join('');
    document.getElementById('category-cards').innerHTML = cards;

    var chartEntries = rows.map(function (r) {
      return { name: r.name, color: r.color, spent: r.spent };
    });
    document.getElementById('donut-slot').innerHTML = charts.donutSVG(chartEntries, totals.spent);
    document.getElementById('donut-legend').innerHTML = rows.map(function (r) {
      var share = totals.spent > 0 ? Math.round((r.spent / totals.spent) * 100) : 0;
      return '<li><span class="dot" style="background:' + r.color + '"></span>' + r.name +
        '<span class="legend-amt">' + money(r.spent) + ' · ' + share + '%</span></li>';
    }).join('');

    document.getElementById('cashflow-slot').innerHTML = charts.cashflowSVG(data.cashflow);
  }

  window.LedgerlyBudget = {
    spentByCategory: spentByCategory,
    monthTotals: monthTotals,
    categoryRows: categoryRows,
    renderDashboard: renderDashboard,
    money: money,
    moneyCents: moneyCents,
  };
})();
