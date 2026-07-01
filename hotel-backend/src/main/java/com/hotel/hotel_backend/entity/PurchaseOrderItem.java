package com.hotel.hotel_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "purchase_order_item")
public class PurchaseOrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String itemName;

    private Double currentStock;

    private Double requirement;

    private Double approvedQty;

    public PurchaseOrderItem() {
    }

    public Long getId() {
        return id;
    }

    public void setId(
            Long id
    ) {
        this.id = id;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(
            String itemName
    ) {
        this.itemName = itemName;
    }

    public Double getCurrentStock() {
        return currentStock;
    }

    public void setCurrentStock(
            Double currentStock
    ) {
        this.currentStock = currentStock;
    }

    public Double getRequirement() {
        return requirement;
    }

    public void setRequirement(
            Double requirement
    ) {
        this.requirement = requirement;
    }

    public Double getApprovedQty() {
        return approvedQty;
    }

    public void setApprovedQty(
            Double approvedQty
    ) {
        this.approvedQty = approvedQty;
    }
}

