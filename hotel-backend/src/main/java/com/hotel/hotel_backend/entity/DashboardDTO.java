package com.hotel.hotel_backend.entity;

public class DashboardDTO {

    /* =========================
       INVENTORY
    ========================= */

    private long totalInventoryItems;
    private long lowStockItems;
    private long outOfStockItems;

    /* =========================
       PURCHASE
    ========================= */

    private long totalPurchaseOrders;
    private long pendingPurchaseOrders;
    private long approvedPurchaseOrders;
    private long receivedPurchaseOrders;

    /* =========================
       VENDORS
    ========================= */

    private long totalVendors;

    /* =========================
       STOCK MOVEMENT
    ========================= */

    private long todayStockIn;
    private long todayStockOut;

    /* =========================
       CONSUMPTION
    ========================= */

    private double todayConsumption;
    private double yesterdayConsumption;
    private double weekConsumption;
    private double monthConsumption;

    public DashboardDTO() {
    }

    public long getTotalInventoryItems() {
        return totalInventoryItems;
    }

    public void setTotalInventoryItems(long totalInventoryItems) {
        this.totalInventoryItems = totalInventoryItems;
    }

    public long getLowStockItems() {
        return lowStockItems;
    }

    public void setLowStockItems(long lowStockItems) {
        this.lowStockItems = lowStockItems;
    }

    public long getOutOfStockItems() {
        return outOfStockItems;
    }

    public void setOutOfStockItems(long outOfStockItems) {
        this.outOfStockItems = outOfStockItems;
    }

    public long getTotalPurchaseOrders() {
        return totalPurchaseOrders;
    }

    public void setTotalPurchaseOrders(long totalPurchaseOrders) {
        this.totalPurchaseOrders = totalPurchaseOrders;
    }

    public long getPendingPurchaseOrders() {
        return pendingPurchaseOrders;
    }

    public void setPendingPurchaseOrders(long pendingPurchaseOrders) {
        this.pendingPurchaseOrders = pendingPurchaseOrders;
    }

    public long getApprovedPurchaseOrders() {
        return approvedPurchaseOrders;
    }

    public void setApprovedPurchaseOrders(long approvedPurchaseOrders) {
        this.approvedPurchaseOrders = approvedPurchaseOrders;
    }

    public long getReceivedPurchaseOrders() {
        return receivedPurchaseOrders;
    }

    public void setReceivedPurchaseOrders(long receivedPurchaseOrders) {
        this.receivedPurchaseOrders = receivedPurchaseOrders;
    }

    public long getTotalVendors() {
        return totalVendors;
    }

    public void setTotalVendors(long totalVendors) {
        this.totalVendors = totalVendors;
    }

    public long getTodayStockIn() {
        return todayStockIn;
    }

    public void setTodayStockIn(long todayStockIn) {
        this.todayStockIn = todayStockIn;
    }

    public long getTodayStockOut() {
        return todayStockOut;
    }

    public void setTodayStockOut(long todayStockOut) {
        this.todayStockOut = todayStockOut;
    }

    public double getTodayConsumption() {
        return todayConsumption;
    }

    public void setTodayConsumption(double todayConsumption) {
        this.todayConsumption = todayConsumption;
    }

    public double getYesterdayConsumption() {
        return yesterdayConsumption;
    }

    public void setYesterdayConsumption(double yesterdayConsumption) {
        this.yesterdayConsumption = yesterdayConsumption;
    }

    public double getWeekConsumption() {
        return weekConsumption;
    }

    public void setWeekConsumption(double weekConsumption) {
        this.weekConsumption = weekConsumption;
    }

    public double getMonthConsumption() {
        return monthConsumption;
    }

    public void setMonthConsumption(double monthConsumption) {
        this.monthConsumption = monthConsumption;
    }

}