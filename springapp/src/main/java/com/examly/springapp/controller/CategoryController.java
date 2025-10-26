package com.examly.springapp.controller;

import com.examly.springapp.dto.BudgetSummaryDto;
import com.examly.springapp.model.Category;
import com.examly.springapp.service.BudgetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "*")
public class CategoryController {

    private final BudgetService budgetService;

    public CategoryController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @PostMapping
    public ResponseEntity<Category> addCategory(@RequestBody Category category) {
        return ResponseEntity.ok(budgetService.addCategory(category));
    }

    @GetMapping
    public ResponseEntity<List<Category>>
     getAllCategories() {
        return ResponseEntity.ok(budgetService.getAllCategories());
    }

    @GetMapping("/summary")
    public ResponseEntity<List<BudgetSummaryDto>> getSummary() {
        return ResponseEntity.ok(budgetService.getBudgetSummary());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCategory(@PathVariable Long id) {
        budgetService.deleteCategory(id);
        return ResponseEntity.ok("Category deleted successfully");
    }
    @DeleteMapping("/all")
    public ResponseEntity<String> deleteAllCategories() {
        budgetService.deleteAllCategories();
        return ResponseEntity.ok("All categories deleted successfully");
    }

    @PostMapping("/reset")
    public ResponseEntity<String> resetDatabase() {
        budgetService.deleteAllCategories();
        return ResponseEntity.ok("Database reset successfully");
    }

    @PutMapping("/{id}/spent")
    public ResponseEntity<Category> updateSpentAmount(@PathVariable Long id, @RequestBody AmountRequest request) {
        return ResponseEntity.ok(budgetService.updateSpentAmount(id, request.getAmount()));
    }

    @PutMapping("/{id}/income")
    public ResponseEntity<Category> addIncome(@PathVariable Long id, @RequestBody AmountRequest request) {
        return ResponseEntity.ok(budgetService.addIncome(id, request.getAmount()));
    }

    @PutMapping("/{id}/allocated")
    public ResponseEntity<Category> updateAllocatedAmount(@PathVariable Long id, @RequestBody AmountRequest request) {
        return ResponseEntity.ok(budgetService.updateAllocatedAmount(id, request.getAmount()));
    }

    public static class AmountRequest {
        private double amount;
        
        public double getAmount() { return amount; }
        public void setAmount(double amount) { this.amount = amount; }
    }
}
