function TransactionList({ transactions }) {

 return (
  <div>
    <h2>Transactions</h2>

    {transactions.map((item) => (
      <div
        className="transaction-item"
        key={item.id}
      >
        <strong>{item.description}</strong>
        {" | "} ₹{item.amount}
        {" | "} {item.category}
        {" | "} {item.type}
      </div>
    ))}
  </div>
);
}

export default TransactionList;