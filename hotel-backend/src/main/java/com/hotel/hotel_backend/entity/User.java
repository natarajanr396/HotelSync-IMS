package com.hotel.hotel_backend.entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String username;

    private String password;

    private String role;

    private String status;

    private LocalDate createdDate;

    private String approvedBy;

    private LocalDate approvedDate;


    /* =========================
       PAGE PERMISSIONS
    ========================= */

    private Boolean dashboard;

    private Boolean inventory;

    private Boolean stockIn;

    private Boolean stockOut;

    private Boolean purchaseOrder;

    private Boolean vendors;

    private Boolean reports;

    private Boolean userManagement;

    private Boolean backupRestore;

    /* =========================
       CONSTRUCTOR
    ========================= */

    public User() {
    }

    /* =========================
       GETTERS & SETTERS
    ========================= */

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(LocalDate createdDate) {
        this.createdDate = createdDate;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public LocalDate getApprovedDate() {
        return approvedDate;
    }

    public void setApprovedDate(LocalDate approvedDate) {
        this.approvedDate = approvedDate;
    }

    public Boolean getDashboard() {
        return dashboard;
    }

    public void setDashboard(Boolean dashboard) {
        this.dashboard = dashboard;
    }

    public Boolean getInventory() {
        return inventory;
    }

    public void setInventory(Boolean inventory) {
        this.inventory = inventory;
    }

    public Boolean getStockIn() {
        return stockIn;
    }

    public void setStockIn(Boolean stockIn) {
        this.stockIn = stockIn;
    }

    public Boolean getStockOut() {
        return stockOut;
    }

    public void setStockOut(Boolean stockOut) {
        this.stockOut = stockOut;
    }

    public Boolean getPurchaseOrder() {
        return purchaseOrder;
    }

    public void setPurchaseOrder(Boolean purchaseOrder) {
        this.purchaseOrder = purchaseOrder;
    }

    public Boolean getVendors() {
        return vendors;
    }

    public void setVendors(Boolean vendors) {
        this.vendors = vendors;
    }

    public Boolean getReports() {
        return reports;
    }

    public void setReports(Boolean reports) {
        this.reports = reports;
    }

    public Boolean getUserManagement() {
        return userManagement;
    }

    public void setUserManagement(Boolean userManagement) {
        this.userManagement = userManagement;
    }

    public Boolean getBackupRestore() {
       return backupRestore;
    }

    public void setBackupRestore(Boolean backupRestore) {
       this.backupRestore = backupRestore;
    }
    
}