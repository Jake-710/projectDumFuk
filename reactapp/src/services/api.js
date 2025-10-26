// src/services/api.js
const BASE_URL = "https://8080-febfddbaeedcfcbebabbffbbceef.premiumproject.examly.io/api/categories";
console.log('API Base URL:', BASE_URL);

/**
 * Add a new budget category.
 * @param {Object} category - The category to add.
 * @returns {Promise<Object>} Response JSON.
 */
export const addCategory = async (category) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(category),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Failed to add category");
    }
    return await res.json();
  } catch (error) {
    console.error("Error adding category:", error);
    throw error;
  }
};

/**
 * Fetch all categories.
 * @returns {Promise<Array>} List of categories.
 */
export const getCategories = async () => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Failed to fetch categories");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

/**
 * Fetch budget summary (used by App.js).
 * @returns {Promise<Array>} Budget summary data.
 */
export const getBudgetSummary = async () => {
  try {
    const res = await fetch(`${BASE_URL}/summary`);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Failed to fetch budget summary");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching budget summary:", error);
    throw error;
  }
};

/**
 * Update spent amount for a category.
 * @param {number} id - Category ID.
 * @param {number} amount - New spent amount.
 * @returns {Promise<Object>} Updated category.
 */
export const updateSpentAmount = async (id, amount) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/spent`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: parseFloat(amount) }),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`HTTP ${res.status}: ${errorText || "Failed to update spent amount"}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error updating spent amount:", error);
    throw error;
  }
};

/**
 * Add income to a category.
 * @param {number} id - Category ID.
 * @param {number} amount - Income amount to add.
 * @returns {Promise<Object>} Updated category.
 */
export const addIncome = async (id, amount) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/income`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: parseFloat(amount) }),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`HTTP ${res.status}: ${errorText || "Failed to add income"}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error adding income:", error);
    throw error;
  }
};

/**
 * Update allocated amount for a category.
 * @param {number} id - Category ID.
 * @param {number} amount - New allocated amount.
 * @returns {Promise<Object>} Updated category.
 */
export const updateAllocatedAmount = async (id, amount) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/allocated`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: parseFloat(amount) }),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`HTTP ${res.status}: ${errorText || "Failed to update allocated amount"}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error updating allocated amount:", error);
    throw error;
  }
};

/**
 * Delete a category.
 * @param {number} id - Category ID.
 * @returns {Promise<string>} Success message.
 */
export const deleteCategory = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`HTTP ${res.status}: ${errorText || "Failed to delete category"}`);
    }
    return await res.text();
  } catch (error) {
    console.error("Error deleting category:", error);
    throw error;
  }
};

/**
 * Reset the entire database.
 * @returns {Promise<string>} Success message.
 */
export const resetDatabase = async () => {
  try {
    const res = await fetch(`${BASE_URL}/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Failed to reset database");
    }
    return await res.text();
  } catch (error) {
    console.error("Error resetting database:", error);
    throw error;
  }
};
