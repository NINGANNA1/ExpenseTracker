import { useState, useContext, useEffect } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

const ExpenseForm = ({ editing, setEditing }) => {
  const { addExpense, updateExpense } = useContext(ExpenseContext);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'travel',
    date: '',
  });

  //when editing changes this runs. and updates formData
  useEffect(() => {
    if (editing) {
      setFormData(editing);
    }
  }, [editing]);

  //on entering the each field.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //on submiting the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.amount || !formData.date) return;

    if (editing) {
      updateExpense(formData);
      setEditing(null);
    } else {
      addExpense(formData);
    }

    //after submitting it again back original state.
    setFormData({
      title: '',
      amount: '',
      category: 'travel',
      date: '',
    });
  };

  return (
    <div className="card">
      <h3>{editing ? 'Edit Expense' : 'Add Expense'}</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button type="submit">
          {editing ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
