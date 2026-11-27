// LEDGERLY — the savings page. The emergency-fund calculator is live:
// move either slider (or type in the boxes beside them) and the months to
// goal, the finish date and the progress bar update in the same instant.
// Below it, the household's other goals sit as plain progress cards.

(function () {
  'use strict';

  var data = window.LedgerlyData;
  var money = window.LedgerlyBudget.money;

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  // Whole months of saving `monthly` to cover `remaining`, counting from
  // December 2026 (the first full month after the sample month).
  function planFor(target, saved, monthly) {
    var remaining = Math.max(target - saved, 0);
    var months = monthly > 0 ? Math.ceil(remaining / monthly) : 0;
    var startIndex = 11; // December 2026, as a month index from Jan 2026 = 0
    var finishIndex = startIndex + months - 1;
    var finishYear = 2026 + Math.floor(finishIndex / 12);
    var finishMonth = MONTH_NAMES[((finishIndex % 12) + 12) % 12];
    return {
      remaining: remaining,
      months: months,
      finish: months === 0 ? 'Already there' : finishMonth + ' ' + finishYear,
      pct: target > 0 ? Math.min(Math.round((saved / target) * 100), 100) : 0,
    };
  }

  function renderCalculator() {
    var goal = data.goals.emergency;
    var target = Number(document.getElementById('goal-target').value);
    var monthly = Number(document.getElementById('goal-monthly').value);
    document.getElementById('goal-target-out').textContent = money(target);
    document.getElementById('goal-monthly-out').textContent = money(monthly) + ' / month';

    var plan = planFor(target, goal.saved, monthly);
    document.getElementById('goal-months').textContent =
      plan.months === 0 ? '0 months' : plan.months + (plan.months === 1 ? ' month' : ' months');
    document.getElementById('goal-finish').textContent = plan.finish;
    document.getElementById('goal-remaining').textContent = money(plan.remaining);
    document.getElementById('goal-progress-fill').style.width = plan.pct + '%';
    document.getElementById('goal-progress-text').textContent =
      money(goal.saved) + ' saved of ' + money(target) + ' — ' + plan.pct + '% there';
  }

  function renderOtherGoals() {
    document.getElementById('other-goals').innerHTML = data.goals.others.map(function (g) {
      var pct = Math.min(Math.round((g.saved / g.target) * 100), 100);
      return (
        '<article class="goal-card">' +
        '<h3>' + g.name + '</h3>' +
        '<p class="cat-figures"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) + ' · ' + pct + '%</p>' +
        '<div class="bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<p class="goal-left">' + money(g.target - g.saved) + ' to go</p>' +
        '</article>'
      );
    }).join('');
  }

  function initGoals() {
    var goal = data.goals.emergency;
    var targetInput = document.getElementById('goal-target');
    var monthlyInput = document.getElementById('goal-monthly');
    targetInput.value = goal.target;
    monthlyInput.value = goal.monthly;
    document.getElementById('goal-saved').textContent = money(goal.saved);
    targetInput.addEventListener('input', renderCalculator);
    monthlyInput.addEventListener('input', renderCalculator);
    renderCalculator();
    renderOtherGoals();
  }

  window.LedgerlyGoals = { initGoals: initGoals, planFor: planFor };
})();
