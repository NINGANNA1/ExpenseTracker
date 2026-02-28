import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

const MonthlyChart = () => {
  const { expenses } = useContext(ExpenseContext);

  const monthlyData = {};

  expenses.forEach((exp) => {
    const month = new Date(exp.date).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyData[month]) monthlyData[month] = 0;
    monthlyData[month] += Number(exp.amount);
  });

  const chartData = Object.keys(monthlyData).map((month) => ({
    month,
    total: monthlyData[month],
  }));

  return (
    <div className="card">
      <h3>Monthly Summary</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChart;
