import { createContext, useState, useEffect, Children } from 'react';
//creates a context object that lets you share values through the components tree without prop drilling.

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : []; //if found parses the json string to array.
  });

  const [count, setCount]= useState(0);
//const expense = [{title:uberRide, Amount:500, Category: Travel, Date:10000000},{title:Electricity bill, Amount:800, Category=bills}]
  //lazy initializer->runs only once on mount(not every render)

  //writing to localstorage when dependencies change.
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]); //this effect runs after every render where expenses changed.
  //It serializes the expenses array to JSON and stores it in the browser's localstorage.
  

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
  };
 //function update(prev=>{[]})
  //creates a new array(immutability) with the existing expenses plus the new one.

  const updateExpense = (updatedExpense) => {
    setExpenses(
      expenses.map((exp) =>
        exp.id === updatedExpense.id ? updatedExpense : exp
      )
    );
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };


  //wraps children with the provider, exposing state and Actions
  return (
    <ExpenseContext.Provider
      value={{ expenses, addExpense, updateExpense, deleteExpense }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
