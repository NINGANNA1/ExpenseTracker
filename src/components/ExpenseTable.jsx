import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const ExpenseTable = ({ setEditing }) => {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  return (
    <div className="card">
      <h3>Expense Records</h3>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>₹ {item.amount}</td>
                <td>{item.category}</td>
                <td>{item.date}</td>
                <td>
                  <button onClick={() => setEditing(item)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteExpense(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpenseTable;