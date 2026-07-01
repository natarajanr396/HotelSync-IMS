package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.DashboardDTO;
import com.hotel.hotel_backend.entity.Inventory;
import com.hotel.hotel_backend.entity.StockOut;

import com.hotel.hotel_backend.repository.InventoryRepository;
import com.hotel.hotel_backend.repository.PurchaseOrderRepository;
import com.hotel.hotel_backend.repository.StockInRepository;
import com.hotel.hotel_backend.repository.StockOutRepository;
import com.hotel.hotel_backend.repository.VendorRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private PurchaseOrderRepository purchaseOrderRepository;

    @Autowired
    private VendorRepository vendorRepository;

    @Autowired
    private StockInRepository stockInRepository;

    @Autowired
    private StockOutRepository stockOutRepository;

    public DashboardDTO getDashboardData() {

        DashboardDTO dto = new DashboardDTO();

        /* =========================
           INVENTORY
        ========================= */

        dto.setTotalInventoryItems(
                inventoryRepository.count());

        List<Inventory> inventory =
                inventoryRepository.findAll();

        long lowStock =
                inventory.stream()
                        .filter(item ->
                                item.getCurrentStock() > 0 &&
                                item.getCurrentStock() <= item.getMinimumStock())
                        .count();

        long outOfStock =
                inventory.stream()
                        .filter(item ->
                                item.getCurrentStock() <= 0)
                        .count();

        dto.setLowStockItems(lowStock);
        dto.setOutOfStockItems(outOfStock);

        /* =========================
           PURCHASE ORDERS
        ========================= */

        dto.setTotalPurchaseOrders(
                purchaseOrderRepository.count());

        dto.setPendingPurchaseOrders(
                purchaseOrderRepository.countByStatus("Waiting Approval"));

        dto.setApprovedPurchaseOrders(
                purchaseOrderRepository.countByStatus("Approved"));

        dto.setReceivedPurchaseOrders(
                purchaseOrderRepository.countByStatus("Received"));

        /* =========================
           VENDORS
        ========================= */

        dto.setTotalVendors(
                vendorRepository.count());

        /* =========================
           STOCK MOVEMENT
        ========================= */

        LocalDate today = LocalDate.now();

        dto.setTodayStockIn(
                stockInRepository.countByDate(today));

        dto.setTodayStockOut(
                stockOutRepository.countByDate(today));

        /* =========================
           TODAY CONSUMPTION
        ========================= */

        dto.setTodayConsumption(
                calculateConsumption(
                        stockOutRepository.findByDate(today)));

        /* =========================
           YESTERDAY CONSUMPTION
        ========================= */

        LocalDate yesterday = today.minusDays(1);

        dto.setYesterdayConsumption(
                calculateConsumption(
                        stockOutRepository.findByDate(yesterday)));

        /* =========================
           WEEK CONSUMPTION
        ========================= */

        LocalDate weekStart =
                today.with(
                        TemporalAdjusters.previousOrSame(
                                DayOfWeek.SUNDAY));

        dto.setWeekConsumption(
                calculateConsumption(
                        stockOutRepository.findByDateBetween(
                                weekStart,
                                today)));

        /* =========================
           MONTH CONSUMPTION
        ========================= */

        LocalDate monthStart =
                today.withDayOfMonth(1);

        dto.setMonthConsumption(
                calculateConsumption(
                        stockOutRepository.findByDateBetween(
                                monthStart,
                                today)));

           return dto;
        }

       /* =========================
       CALCULATE CONSUMPTION
       ========================= */

       private double calculateConsumption(
            List<StockOut> stockList) {

        double total = 0;

        for (StockOut stock : stockList) {

            double qty =
                    stock.getQuantity() == null
                            ? 0
                            : stock.getQuantity();

            double rate =
                    stock.getUnitPrice() == null
                            ? 0
                            : stock.getUnitPrice();

            total += qty * rate;
        }

        return total;
    }

}