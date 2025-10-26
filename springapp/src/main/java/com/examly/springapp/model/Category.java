package com.examly.springapp.model;

import javax.persistence.*;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String categoryName;

    @Column(nullable = false)
    private double allocatedAmount;

    @Column(nullable = false)
    private double spentAmount = 0.0;

    @Column(nullable = false)
    private double additionalIncome = 0.0;

    @Column(length = 1000)
    private String description;

    public Category() {}

    public Category(Long id, String categoryName, double allocatedAmount, String description) {
        this.id = id;
        this.categoryName = categoryName;
        this.allocatedAmount = allocatedAmount;
        this.description = description;
    }

    public Category(String categoryName, double allocatedAmount, String description) {
        this.categoryName = categoryName;
        this.allocatedAmount = allocatedAmount;
        this.description = description;
    }

    // getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public double getAllocatedAmount() { return allocatedAmount; }
    public void setAllocatedAmount(double allocatedAmount) { this.allocatedAmount = allocatedAmount; }

    public double getSpentAmount() { return spentAmount; }
    public void setSpentAmount(double spentAmount) { this.spentAmount = spentAmount; }

    public double getAdditionalIncome() { return additionalIncome; }
    public void setAdditionalIncome(double additionalIncome) { this.additionalIncome = additionalIncome; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
