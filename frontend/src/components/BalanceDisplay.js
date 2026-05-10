function BalanceDisplay({ transactions }) {

  const income = transactions
    .filter(item => item.type === "Income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === "Expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (
    <div>

      <h2>Financial Summary</h2>

      <h3>Total Balance: ₹{balance}</h3>

      <h3>Total Income: ₹{income}</h3>

      <h3>Total Expense: ₹{expense}</h3>

    </div>
  );
}

export default BalanceDisplay;