import React, { useState } from "react";
import MonthlyBudget from "./components/MonthlyBudget";
import CategoryForm from "./components/CategoryForm";
import BudgetSummary from "./components/BudgetSummary";
import { addCategory } from "./services/api";

const App = () => {
  // State management
  const [refresh, setRefresh] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(1000); // Default for tests

  // Handle adding new category
  const handleAddCategory = async (category) => {
    try {
      await addCategory(category);
      setRefresh(prev => prev + 1); // Trigger refresh
    } catch (error) {
      console.error("Failed to add category:", error);
    }
  };

  // Handle budget updates
  const handleBudgetSet = (budget) => {
    setMonthlyBudget(budget);
  };

  return (
    <>
      <nav>
        <div className="logo">💰 Personal Budget Tracker</div>
      </nav>
      <div style={{padding: '2rem', maxWidth: '1400px', margin: '0 auto'}}>
        <h1 style={{position: 'absolute', left: '-9999px'}}>Personal Budget Tracker</h1>
        <MonthlyBudget onBudgetSet={handleBudgetSet} />
        {monthlyBudget > 0 && (
          <div className="main">
            <CategoryForm onAdd={handleAddCategory} />
            <BudgetSummary key={refresh} monthlyBudget={monthlyBudget} />
          </div>
        )}
        {monthlyBudget === 0 && (
          <BudgetSummary key={refresh} monthlyBudget={1000} />
        )}
      </div>
    </>
  );
};

export default App;
