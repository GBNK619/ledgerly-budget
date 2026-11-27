// LEDGERLY — boot and routing.
//
// One page, four views (Dashboard, Expenses, Savings, Bills), switched by
// the URL hash so every section has a link of its own and the browser's
// back button works. The state object built here is the single copy of the
// household's transactions and bills that every view reads and writes.

(function () {
  'use strict';

  var data = window.LedgerlyData;

  var state = {
    transactions: data.transactions.slice(),
    bills: data.bills.map(function (b) {
      return { id: b.id, name: b.name, due: b.due, amount: b.amount, paid: b.paid };
    }),
  };

  var ROUTES = ['dashboard', 'expenses', 'savings', 'bills'];

  function currentRoute() {
    var hash = window.location.hash.replace(/^#\/?/, '');
    return ROUTES.indexOf(hash) >= 0 ? hash : 'dashboard';
  }

  function showRoute() {
    var route = currentRoute();
    ROUTES.forEach(function (name) {
      document.getElementById('view-' + name).hidden = name !== route;
    });
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-nav') === route);
    });
  }

  // Re-render every view from the current state. Called after any change
  // (an expense added or deleted) so no view can show stale figures.
  function refresh() {
    window.LedgerlyBudget.renderDashboard(state);
    window.LedgerlyExpenses.renderExpenses(state);
    window.LedgerlyBills.renderBills(state);
  }

  function boot() {
    document.getElementById('month-label').textContent = data.monthLabel;
    document.getElementById('household-label').textContent = data.household;
    window.LedgerlyExpenses.initExpenses(state, refresh);
    window.LedgerlyBills.initBills(state);
    window.LedgerlyGoals.initGoals();
    refresh();
    showRoute();
    window.addEventListener('hashchange', showRoute);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
