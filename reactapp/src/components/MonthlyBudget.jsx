import React, { useState, useEffect } from 'react';
import { resetDatabase } from '../services/api';

const MonthlyBudget = ({ onBudgetSet }) => {
  const [currentMonth, setCurrentMonth] = useState('');
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [isSet, setIsSet] = useState(false);

  useEffect(() => {
    const now = new Date();
    const monthYear = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    setCurrentMonth(monthYear);
    
    // Check if budget is already set for this month
    const savedBudget = localStorage.getItem(`budget-${monthYear}`);
    if (savedBudget) {
      setMonthlyBudget(savedBudget);
      setIsSet(true);
      onBudgetSet(parseFloat(savedBudget));
    }
  }, [onBudgetSet]);

  const handleSetBudget = () => {
    if (monthlyBudget && parseFloat(monthlyBudget) > 0) {
      localStorage.setItem(`budget-${currentMonth}`, monthlyBudget);
      setIsSet(true);
      onBudgetSet(parseFloat(monthlyBudget));
    }
  };

  const handleReset = () => {
    localStorage.removeItem(`budget-${currentMonth}`);
    setMonthlyBudget('');
    setIsSet(false);
    onBudgetSet(0);
  };

  const handleResetDatabase = async () => {
    if (window.confirm('Are you sure you want to delete all categories? This cannot be undone.')) {
      try {
        await resetDatabase();
        alert('Database reset successfully!');
      } catch (error) {
        alert('Failed to reset database: ' + error.message);
      }
    }
  };

  const handleAddGlobalIncome = async () => {
    const amount = prompt("Enter additional income amount:");
    if (amount && !isNaN(parseFloat(amount)) && parseFloat(amount) > 0) {
      const currentBudget = parseFloat(monthlyBudget);
      const newBudget = currentBudget + parseFloat(amount);
      localStorage.setItem(`budget-${currentMonth}`, newBudget.toString());
      setMonthlyBudget(newBudget.toString());
      onBudgetSet(newBudget);
    }
  };

  if (isSet) {
    return (
      <div className="card fade-in" style={{marginBottom: '2rem', textAlign: 'center'}}>
        <h2 className="text-glow">📅 {currentMonth} Budget</h2>
        <div style={{
          padding: '1.5rem',
          background: 'rgba(0, 224, 255, 0.1)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 224, 255, 0.3)',
          margin: '1rem 0'
        }}>
          <p style={{fontSize: '2rem', fontWeight: '700', color: 'var(--accent)', textShadow: '0 0 20px rgba(0, 224, 255, 0.5)'}}>
            ${parseFloat(monthlyBudget).toFixed(2)}
          </p>
          <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Total Available Budget</p>
        </div>
        <div style={{display: 'flex', gap: '1rem', marginTop: '1.5rem'}}>
          <button onClick={handleAddGlobalIncome} className="btn" style={{flex: 1}}>
            ➕ Add Income
          </button>
          <button onClick={handleReset} className="btn" style={{flex: 1}}>
            🔄 Reset Budget
          </button>
          <button 
            onClick={handleResetDatabase} 
            className="btn" 
            style={{
              flex: 1, 
              background: 'linear-gradient(90deg, #ff6b6b, #ff5252)',
              boxShadow: '0 0 12px rgba(255, 107, 107, 0.25)'
            }}
          >
            🗑️ Clear All Data
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card fade-in" style={{marginBottom: '2rem', textAlign: 'center'}}>
      <h2 className="text-glow">📅 Set Budget for {currentMonth}</h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '1.5rem'}}>Start by setting your monthly budget to begin tracking expenses</p>
      <div>
        <label htmlFor="monthly-budget">Monthly Budget Amount ($)</label>
        <input
          id="monthly-budget"
          type="number"
          step="0.01"
          value={monthlyBudget}
          onChange={(e) => setMonthlyBudget(e.target.value)}
          placeholder="Enter your monthly budget (e.g., 2500.00)"
          style={{textAlign: 'center', fontSize: '1.1rem'}}
        />
        <button onClick={handleSetBudget} className="btn">
          ✨ Set Monthly Budget
        </button>
      </div>
    </div>
  );
};

export default MonthlyBudget;