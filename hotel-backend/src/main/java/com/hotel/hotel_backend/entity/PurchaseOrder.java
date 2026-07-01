package com.hotel.hotel_backend.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "purchase_order")
public class PurchaseOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String poNumber;

    private String category;

    private String status;

    private String vendor;

    private String approvedBy;

    private LocalDate createdDate;

    private String remarks;

    @OneToMany(
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @JoinColumn(
            name = "purchase_order_id"
    )
    private List<PurchaseOrderItem> items = new ArrayList<>();

    public PurchaseOrder() {
    }

    public Long getId() {
        return id;
    }

    public void setId(
            Long id
    ) {
        this.id = id;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(
            String poNumber
    ) {
        this.poNumber = poNumber;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(
            String category
    ) {
        this.category = category;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(
            String status
    ) {
        this.status = status;
    }

    public String getVendor() {
        return vendor;
    }

    public void setVendor(
            String vendor
    ) {
        this.vendor = vendor;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(
            String approvedBy
    ) {
        this.approvedBy = approvedBy;
    }

    public LocalDate getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(
            LocalDate createdDate
    ) {
        this.createdDate = createdDate;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(
            String remarks
    ) {
        this.remarks = remarks;
    }

    public List<PurchaseOrderItem> getItems() {
        return items;
    }

    public void setItems(
            List<PurchaseOrderItem> items
    ) {
        this.items = items;
    }
}

