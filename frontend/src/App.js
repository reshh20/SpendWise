import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import AddTransactionForm from "./components/AddTransactionForm";
import TransactionList from "./components/TransactionList";
import BalanceDisplay from "./components/BalanceDisplay";

function App() {

  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {

    const response = await axios.get(
      "http://localhost:8080/api/transactions"
    );

    setTransactions(response.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="container">

      <h1>SpendWise Dashboard</h1>

      <div className="card">
        <BalanceDisplay
          transactions={transactions}
        />
      </div>

      <div className="card">
        <AddTransactionForm
          fetchTransactions={fetchTransactions}
        />
      </div>

      <div className="card">
        <TransactionList
          transactions={transactions}
        />
      </div>

    </div>
  );
}

export default App;