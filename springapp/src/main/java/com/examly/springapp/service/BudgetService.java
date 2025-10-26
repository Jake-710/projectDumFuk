package com.examly.springapp.service;

import com.examly.springapp.dto.BudgetSummaryDto;
import com.examly.springapp.model.Category;
import com.examly.springapp.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class BudgetService {

    private final CategoryRepository categoryRepository;

    public BudgetService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // public Category addCategory(Category category) {
    //     return categoryRepository.save(category);
    // }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public List<BudgetSummaryDto> getBudgetSummary() {
        return categoryRepository.findAll().stream()
                .map(c -> new BudgetSummaryDto(
                        c.getCategoryName(),
                        c.getAllocatedAmount(),
                        c.getSpentAmount()
                ))
                .collect(Collectors.toList());
    }

    public Category updateSpentAmount(Long id, double amount) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Category with id " + id + " not found"));
        
        if (amount < 0) {
            throw new IllegalArgumentException("Spent amount cannot be negative");
        }
        
        category.setSpentAmount(amount);
        Category saved = categoryRepository.save(category);
        System.out.println("Updated category " + id + " spent amount to: " + amount);
        return saved;
    }

    public Category addIncome(Long id, double amount) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));
        category.setAdditionalIncome(category.getAdditionalIncome() + amount);
        return categoryRepository.save(category);
    }

    public Category updateAllocatedAmount(Long id, double amount) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));
        if (amount < 0) {
            throw new IllegalArgumentException("Allocated amount cannot be negative");
        }
        category.setAllocatedAmount(amount);
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new IllegalArgumentException("Category with id " + id + " not found");
        }
        categoryRepository.deleteById(id);
    }
    public void deleteAllCategories() {
        categoryRepository.deleteAll();
    }
    
    
public Category addCategory(Category category) {
    System.out.println("Saving category: " + category.getCategoryName() + ", allocatedAmount: " + category.getAllocatedAmount());
    return categoryRepository.save(category);
}


}
