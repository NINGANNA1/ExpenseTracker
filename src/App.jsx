import './App.css';
import { Routes, Route } from 'react-router-dom';
import { ExpenseProvider } from './context/ExpenseContext';
import Dashboard from './pages/Dashboard';
import Summary from './pages/Summary';
import Navbar from './components/Navbar';

function App() {
  return (
    <ExpenseProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </ExpenseProvider>
  );
}

export default App;