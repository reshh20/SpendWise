import { useState } from "react";
import axios from "axios";

function AddTransactionForm({ fetchTransactions }) {

  const [transaction, setTransaction] = useState({
    description: "",
    amount: "",
    category: "",
    type: "",
    date: ""
  });

  const handleChange = (e) => {
    setTransaction({
      ...transaction,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:8080/api/transactions",
      transaction
    );

    fetchTransactions();

    setTransaction({
      description: "",
      amount: "",
      category: "",
      type: "",
      date: ""
    });
  };

  return (
    <div>

      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={transaction.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={transaction.amount}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={transaction.category}
          onChange={handleChange}
        />

        <select
          name="type"
          value={transaction.type}
          onChange={handleChange}
        >

          <option value="">
            Select Type
          </option>

          <option value="Income">
            Income
          </option>

          <option value="Expense">
            Expense
          </option>

        </select>

        <input
          type="date"
          name="date"
          value={transaction.date}
          onChange={handleChange}
        />

        <button type="submit">
          Add
        </button>

      </form>

    </div>
  );
}

export default AddTransactionForm;