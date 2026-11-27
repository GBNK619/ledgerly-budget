// LEDGERLY — the expenses page: the month's transactions in a table, with
// a working add form, a delete button on every row and a category filter.
// The list lives in the shared state object, so anything changed here is
// reflected on the dashboard the moment you switch back to it.

(function () {
  'use strict';

  var data = window.LedgerlyData;
  var budget = window.LedgerlyBudget;

  function categoryName(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].name;
    }
    return id;
  }

  function categoryColor(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].color;
    }
    return '#8a8f98';
  }

  function prettyDate(iso) {
    var parts = iso.split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
  }

  function currentFilter() {
    return document.getElementById('filter-category').value;
  }

  function renderExpenses(state) {
    var filter = currentFilter();
    var rows = state.transactions
      .filter(function (t) { return filter === 'all' || t.category === filter; })
      .slice()
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id; });

    var body = document.getElementById('expense-rows');
    if (rows.length === 0) {
      body.innerHTML = '<tr><td colspan="5" class="empty">No expenses in this category yet this month.</td></tr>';
    } else {
      body.innerHTML = rows.map(function (t) {
        return (
          '<tr>' +
          '<td>' + prettyDate(t.date) + '</td>' +
          '<td><span class="dot" style="background:' + categoryColor(t.category) + '"></span>' + categoryName(t.category) + '</td>' +
          '<td>' + t.note + '</td>' +
          '<td class="amt">' + budget.moneyCents(t.amount) + '</td>' +
          '<td><button type="button" class="delete-btn" data-delete="' + t.id + '" aria-label="Delete expense: ' + t.note + '">Delete</button></td>' +
          '</tr>'
        );
      }).join('');
    }

    var filteredTotal = rows.reduce(function (sum, t) { return sum + t.amount; }, 0);
    document.getElementById('expense-count').textContent =
      rows.length + (rows.length === 1 ? ' expense' : ' expenses') +
      (filter === 'all' ? ' this month' : ' in ' + categoryName(filter));
    document.getElementById('expense-total').textContent = budget.moneyCents(filteredTotal);
  }

  // Wire the form, the filter and the delete buttons. Called once at boot;
  // the table body is re-rendered on every change, so deletes are handled
  // by one delegated listener on the table itself.
  function initExpenses(state, refresh) {
    var filterSelect = document.getElementById('filter-category');
    var addSelect = document.getElementById('add-category');
    var options = data.categories.map(function (c) {
      return '<option value="' + c.id + '">' + c.name + '</option>';
    }).join('');
    filterSelect.innerHTML = '<option value="all">All categories</option>' + options;
    addSelect.innerHTML = options;

    filterSelect.addEventListener('change', function () { renderExpenses(state); });

    document.getElementById('expense-rows').addEventListener('click', function (event) {
      var btn = event.target.closest('[data-delete]');
      if (!btn) return;
      var id = Number(btn.getAttribute('data-delete'));
      state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
      refresh();
    });

    document.getElementById('expense-form').addEventListener('submit', function (event) {
      event.preventDefault();
      var amount = Number(document.getElementById('add-amount').value);
      var note = document.getElementById('add-note').value.trim();
      var date = document.getElementById('add-date').value;
      if (!date || !note || !(amount > 0)) return;
      var nextId = state.transactions.reduce(function (max, t) { return Math.max(max, t.id); }, 0) + 1;
      state.transactions.push({
        id: nextId,
        date: date,
        category: addSelect.value,
        note: note,
        amount: Math.round(amount * 100) / 100,
      });
      document.getElementById('add-note').value = '';
      document.getElementById('add-amount').value = '';
      refresh();
    });
  }

  window.LedgerlyExpenses = { renderExpenses: renderExpenses, initExpenses: initExpenses };
})();
