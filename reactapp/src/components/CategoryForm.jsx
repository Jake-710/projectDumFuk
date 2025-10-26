import React, { useState } from "react";

const CategoryForm = ({ onAdd }) => {
  // Form state
  const [categoryName, setCategoryName] = useState("");
  const [allocatedAmount, setAllocatedAmount] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  // Form validation
  const validate = () => {
    const errs = {};
    if (!categoryName.trim()) {
      errs.categoryName = "Category name is required";
    }

    const val = parseFloat(allocatedAmount);
    if (allocatedAmount === "" || isNaN(val) || val < 0) {
      errs.allocatedAmount = "Allocated amount must be a non-negative number";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const category = {
      categoryName: categoryName.trim(),
      allocatedAmount: parseFloat(allocatedAmount),
      description: description.trim(),
    };

    if (onAdd) onAdd(category);

    // Reset form
    setCategoryName("");
    setAllocatedAmount("");
    setDescription("");
    setErrors({});
  };

  return (
    <div className="card fade-in">
      <h2>💰 Add New Category</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="category-name">Category Name</label>
          <input
            id="category-name"
            placeholder="e.g., Groceries, Entertainment"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
          {errors.categoryName && <p style={{color: '#ff6b6b', fontSize: '0.85rem', marginTop: '-0.5rem'}}>{errors.categoryName}</p>}
        </div>

        <div>
          <label htmlFor="allocated-amount">Allocated Amount ($)</label>
          <input
            id="allocated-amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={allocatedAmount}
            onChange={(e) => setAllocatedAmount(e.target.value)}
          />
          {errors.allocatedAmount && <p style={{color: '#ff6b6b', fontSize: '0.85rem', marginTop: '-0.5rem'}}>{errors.allocatedAmount}</p>}
        </div>

        <div>
          <label htmlFor="description">Description (Optional)</label>
          <input
            id="description"
            placeholder="Brief description of this category"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">✨ Add Category</button>
      </form>
    </div>
  );
};

export default CategoryForm;
