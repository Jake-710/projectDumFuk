import React, { useEffect, useState } from "react";
import { getCategories, getBudgetSummary, updateSpentAmount, updateAllocatedAmount, deleteCategory } from "../services/api";

const BudgetSummary = ({ monthlyBudget }) => {
  // State for display data and categories with IDs for actions
  const [categories, setCategories] = useState([]);
  const [categoriesWithIds, setCategoriesWithIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch both summary data (for display) and category data (for IDs)
  const fetchCategories = async () => {
    try {
      const summaryData = await getBudgetSummary();
      const categoryData = await getCategories();
      setCategories(summaryData || []);
      setCategoriesWithIds(categoryData || []);
    } catch (err) {
      setError("Error loading categories");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle dropdown actions (expense, limit, delete)
  const handleAction = async (action, id) => {
    if (!id) {
      alert('Category ID not found');
      return;
    }
    
    // Helper function to validate amount input
    const getValidAmount = (promptText) => {
      const amount = prompt(promptText);
      if (amount === null || amount.trim() === '') return null;
      const numAmount = parseFloat(amount);
      if (isNaN(numAmount) || numAmount < 0) {
        alert('Please enter a valid positive number');
        return null;
      }
      return numAmount;
    };
    
    switch (action) {
      case 'expense':
        const expenseAmount = getValidAmount("Enter expense amount:");
        if (expenseAmount !== null) {
          try {
            await updateSpentAmount(id, expenseAmount);
            fetchCategories();
          } catch (error) {
            alert('Failed to log expense');
          }
        }
        break;
        
      case 'limit':
        const limitAmount = getValidAmount("Enter new budget limit:");
        if (limitAmount !== null) {
          try {
            await updateAllocatedAmount(id, limitAmount);
            fetchCategories();
          } catch (error) {
            alert('Failed to update limit');
          }
        }
        break;
        
      case 'delete':
        if (window.confirm('Are you sure you want to delete this category?')) {
          try {
            await deleteCategory(id);
            fetchCategories();
          } catch (error) {
            alert('Failed to delete category');
          }
        }
        break;
    }
  };

  // Loading and error states
  if (loading) return <div className="card"><p>Loading budget summary</p></div>;
  if (error) return <div className="card"><p style={{color: '#ff6b6b'}}>Error: {error}</p></div>;
  if (categories.length === 0) return <div className="card"><p>No categories yet. Add your first category to get started!</p></div>;

  // Calculate budget totals
  const totalAllocated = categories.reduce((sum, cat) => sum + (parseFloat(cat.allocatedAmount) || 0), 0);
  const totalSpent = categories.reduce((sum, cat) => sum + (parseFloat(cat.spentAmount) || 0), 0);
  const totalAdditionalIncome = categories.reduce((sum, cat) => sum + (parseFloat(cat.additionalIncome) || 0), 0);
  const totalAvailableBudget = monthlyBudget + totalAdditionalIncome;
  const budgetRemaining = totalAvailableBudget - totalSpent;

  return (
    <div className="card fade-in summary-section">
      <h2>📈 Budget Summary</h2>
      
      {/* Budget Overview */}
      <div style={{
        marginBottom: '1.5rem', 
        padding: '1.2rem', 
        background: 'rgba(0, 224, 255, 0.08)', 
        borderRadius: '12px',
        border: '1px solid rgba(0, 224, 255, 0.2)'
      }}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem'}}>
          <div>
            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem'}}>Total Available Budget</p>
            <p style={{fontSize: '1.1rem', fontWeight: '600', color: 'var(--accent)'}}>${totalAvailableBudget.toFixed(2)}</p>
          </div>
          <div>
            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem'}}>Total Allocated</p>
            <p style={{fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)'}}>${totalAllocated.toFixed(2)}</p>
          </div>
          <div>
            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem'}}>Total Spent</p>
            <p style={{fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)'}}>${totalSpent.toFixed(2)}</p>
          </div>
          <div>
            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem'}}>Budget Remaining</p>
            <p style={{fontSize: '1.1rem', fontWeight: '600', color: budgetRemaining >= 0 ? '#4caf50' : '#ff6b6b'}}>
              ${budgetRemaining.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Categories Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>💼 Category</th>
              <th>💰 Budget Limit</th>
              <th>💸 Spent</th>
              <th>💵 Remaining</th>
              <th>⚙️ Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, index) => {
              const allocatedAmount = parseFloat(cat.allocatedAmount) || 0;
              const spentAmount = parseFloat(cat.spentAmount) || 0;
              const additionalIncome = parseFloat(cat.additionalIncome) || 0;
              const totalBudget = allocatedAmount + additionalIncome;
              const remaining = totalBudget - spentAmount;
              
              return (
                <tr key={cat.id || index}>
                  <td style={{fontWeight: '500'}}>{cat.categoryName}</td>
                  <td>${totalBudget.toFixed(2)}</td>
                  <td>${spentAmount.toFixed(2)}</td>
                  <td style={{
                    color: remaining >= 0 ? '#4caf50' : '#ff6b6b',
                    fontWeight: '600'
                  }}>
                    ${remaining.toFixed(2)}
                  </td>
                  <td>
                    {/* Action dropdown - finds category ID by name match */}
                    <select 
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value) {
                          const categoryWithId = categoriesWithIds.find(c => c.categoryName === cat.categoryName);
                          const categoryId = categoryWithId ? categoryWithId.id : null;
                          handleAction(value, categoryId);
                          e.target.value = '';
                        }
                      }}
                      disabled={loading}
                      defaultValue=""
                    >
                      <option value="">Choose Action</option>
                      <option value="expense">💸 Log Expense</option>
                      <option value="limit">✏️ Edit Limit</option>
                      <option value="delete">🗑️ Delete</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BudgetSummary;
