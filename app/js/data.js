// LEDGERLY — sample household data.
//
// One fictional household ("the Alvarez family, two adults, one cat") and one
// month of their money: November 2026. Every number on the site starts here.
// Category spending is never stored directly: budget.js adds up the
// transactions per category, so the dashboard, the donut chart and the
// expenses table can never disagree with each other.
//
// Amounts are USD. Transaction dates are ISO strings so they sort as text.

window.LedgerlyData = {
  monthLabel: 'November 2026',
  household: 'The Alvarez household',
  income: 5850,

  // Monthly spending plan per category. `budget` is the plan; what was
  // actually spent is the sum of the transactions below with this id.
  categories: [
    { id: 'housing',   name: 'Housing',   budget: 1800, color: '#3b6ea5' },
    { id: 'groceries', name: 'Groceries', budget: 700,  color: '#4c9a6c' },
    { id: 'transport', name: 'Transport', budget: 350,  color: '#d9a441' },
    { id: 'utilities', name: 'Utilities', budget: 260,  color: '#7d6fb8' },
    { id: 'dining',    name: 'Dining out', budget: 200, color: '#c65d4e' },
    { id: 'health',    name: 'Health',    budget: 150,  color: '#4aa3a2' },
    { id: 'fun',       name: 'Fun',       budget: 120,  color: '#b85c8a' },
    { id: 'other',     name: 'Other',     budget: 180,  color: '#8a8f98' },
  ],

  // The month's spending, newest last. The per-category sums are:
  // housing 1650, groceries 612, transport 284, utilities 231, dining 196,
  // health 120, fun 88, other 143 — 3324 in all.
  transactions: [
    { id: 1,  date: '2026-11-01', category: 'housing',   note: 'Rent — Maple Street apartment', amount: 1650.00 },
    { id: 2,  date: '2026-11-02', category: 'other',     note: 'Household supplies — detergent, bulbs', amount: 64.25 },
    { id: 3,  date: '2026-11-03', category: 'groceries', note: 'Supermarket — weekly shop', amount: 214.60 },
    { id: 4,  date: '2026-11-04', category: 'transport', note: 'Metro passes, two adults', amount: 96.00 },
    { id: 5,  date: '2026-11-05', category: 'utilities', note: 'Electric bill — October use', amount: 112.40 },
    { id: 6,  date: '2026-11-07', category: 'dining',    note: 'Pizza night with the neighbours', amount: 58.00 },
    { id: 7,  date: '2026-11-08', category: 'health',    note: 'Pharmacy — prescriptions', amount: 34.60 },
    { id: 8,  date: '2026-11-09', category: 'fun',       note: 'Cinema — two tickets, one popcorn', amount: 32.00 },
    { id: 9,  date: '2026-11-10', category: 'groceries', note: 'Farmers market — vegetables and eggs', amount: 187.40 },
    { id: 10, date: '2026-11-12', category: 'transport', note: 'Fuel for the car', amount: 88.50 },
    { id: 11, date: '2026-11-12', category: 'utilities', note: 'Water and sewer bill', amount: 53.60 },
    { id: 12, date: '2026-11-13', category: 'health',    note: 'Dentist — check-up copay', amount: 85.40 },
    { id: 13, date: '2026-11-14', category: 'dining',    note: 'Sushi dinner — anniversary', amount: 96.50 },
    { id: 14, date: '2026-11-15', category: 'other',     note: 'Cat food and litter', amount: 78.75 },
    { id: 15, date: '2026-11-16', category: 'utilities', note: 'Internet — fibre plan', amount: 65.00 },
    { id: 16, date: '2026-11-17', category: 'groceries', note: 'Supermarket — pantry restock', amount: 210.00 },
    { id: 17, date: '2026-11-18', category: 'fun',       note: 'Concert ticket — chamber orchestra', amount: 56.00 },
    { id: 18, date: '2026-11-19', category: 'transport', note: 'Fuel and city parking', amount: 99.50 },
    { id: 19, date: '2026-11-21', category: 'dining',    note: 'Café brunch and bakery', amount: 41.50 },
  ],

  // Recurring monthly bills. `due` is the day the bill lands; `paid` is the
  // household's own checkbox state for this month.
  bills: [
    { id: 'rent',      name: 'Rent',                  due: 'Dec 1',  amount: 1650, paid: false },
    { id: 'electric',  name: 'Electricity',           due: 'Nov 28', amount: 112,  paid: false },
    { id: 'phone',     name: 'Phone plans (two lines)', due: 'Nov 24', amount: 45, paid: false },
    { id: 'insurance', name: 'Home insurance',        due: 'Nov 20', amount: 86,   paid: true },
    { id: 'internet',  name: 'Internet',              due: 'Nov 16', amount: 65,   paid: true },
    { id: 'water',     name: 'Water and sewer',       due: 'Nov 12', amount: 54,   paid: true },
    { id: 'streaming', name: 'Music + video streaming', due: 'Nov 9', amount: 24,  paid: true },
    { id: 'gym',       name: 'Gym membership',        due: 'Nov 5',  amount: 39,   paid: true },
  ],

  // Six months of cash flow for the bar chart. November's "spent" is the
  // transaction total above, so the chart and the dashboard agree.
  cashflow: [
    { month: 'Jun', income: 5700, spent: 3410 },
    { month: 'Jul', income: 5700, spent: 3685 },
    { month: 'Aug', income: 5850, spent: 3520 },
    { month: 'Sep', income: 5850, spent: 3905 },
    { month: 'Oct', income: 5850, spent: 3612 },
    { month: 'Nov', income: 5850, spent: 3324 },
  ],

  // Savings goals. The emergency fund drives the calculator on the Savings
  // page; the other two are shown as plain progress cards.
  goals: {
    emergency: { name: 'Emergency fund', target: 10000, saved: 4250, monthly: 400 },
    others: [
      { name: 'Kyoto trip — spring 2027', target: 3000, saved: 1140 },
      { name: 'New laptop',               target: 1800, saved: 620 },
    ],
  },
};
