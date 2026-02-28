import { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const Summary = () => {
  const { expenses } = useContext(ExpenseContext);

  // Monthly summary
  const monthlyData = {};

  expenses.forEach((exp) => {
    const month = new Date(exp.date).toLocaleString('default', {
      month: 'short',
    });

    if (!monthlyData[month]) monthlyData[month] = 0;
    monthlyData[month] += Number(exp.amount);
  });

  const monthlyChartData = Object.keys(monthlyData).map((month) => ({
    month,
    total: monthlyData[month],
  }));

  // Category summary
  const categoryData = {};

  expenses.forEach((exp) => {
    if (!categoryData[exp.category]) categoryData[exp.category] = 0;

    categoryData[exp.category] += Number(exp.amount);
  });

  const categoryChartData = Object.keys(categoryData).map((cat) => ({
    name: cat,
    value: categoryData[cat],
  }));

  const COLORS = ['#2563eb', '#16a34a', '#dc2626'];

  return (
    <div className="container">
      <h1>Expense Summary</h1>

      <div className="chart-grid">
        {/* Monthly Bar Chart */}
        <div className="card">
          <h3>Monthly Summary</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie Chart */}
        <div className="card">
          <h3>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryChartData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {categoryChartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Summary;
