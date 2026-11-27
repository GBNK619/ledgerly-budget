// LEDGERLY — the bills page: every recurring monthly bill with its due
// day, and a "paid" checkbox per bill. Ticking a box updates the row, the
// paid-so-far total and the still-due total immediately — this is the
// household's own checklist, not a bank feed.

(function () {
  'use strict';

  var money = window.LedgerlyBudget.money;

  function renderBills(state) {
    var total = 0;
    var paidTotal = 0;
    state.bills.forEach(function (b) {
      total += b.amount;
      if (b.paid) paidTotal += b.amount;
    });

    document.getElementById('bill-rows').innerHTML = state.bills.map(function (b) {
      return (
        '<li class="bill-row' + (b.paid ? ' is-paid' : '') + '">' +
        '<label class="bill-check">' +
        '<input type="checkbox" data-bill="' + b.id + '"' + (b.paid ? ' checked' : '') + '>' +
        '<span class="bill-name">' + b.name + '</span>' +
        '</label>' +
        '<span class="bill-due">due ' + b.due + '</span>' +
        '<span class="bill-amt">' + money(b.amount) + '</span>' +
        '<span class="bill-badge">' + (b.paid ? 'Paid' : 'Unpaid') + '</span>' +
        '</li>'
      );
    }).join('');

    document.getElementById('bills-total').textContent = money(total);
    document.getElementById('bills-paid').textContent = money(paidTotal);
    document.getElementById('bills-due').textContent = money(total - paidTotal);
    var paidCount = state.bills.filter(function (b) { return b.paid; }).length;
    document.getElementById('bills-count').textContent =
      paidCount + ' of ' + state.bills.length + ' bills marked paid';
  }

  function initBills(state) {
    document.getElementById('bill-rows').addEventListener('change', function (event) {
      var box = event.target.closest('[data-bill]');
      if (!box) return;
      var bill = state.bills.find(function (b) { return b.id === box.getAttribute('data-bill'); });
      if (bill) {
        bill.paid = box.checked;
        renderBills(state);
      }
    });
  }

  window.LedgerlyBills = { renderBills: renderBills, initBills: initBills };
})();
