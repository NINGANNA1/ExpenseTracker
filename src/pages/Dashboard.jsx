import { useState, useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseTable from '../components/ExpenseTable';
import MonthlyChart from '../components/MonthlyChart';

const Dashboard = () => {
  const { expenses } = useContext(ExpenseContext);
  const [editing, setEditing] = useState(null);

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="container">
      <h1>Expense Tracker Dashboard</h1>

      <div className="summary">
        <h2>Total Expense</h2>
        <p>₹ {total.toLocaleString()}</p>
      </div>

      <div className="grid">
        <ExpenseForm editing={editing} setEditing={setEditing} />
        <ExpenseTable setEditing={setEditing} />
      </div>

      
    </div>
  );
};

export default Dashboard;