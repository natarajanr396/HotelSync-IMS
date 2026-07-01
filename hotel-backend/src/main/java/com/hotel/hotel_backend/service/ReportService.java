package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.repository.InventoryRepository;
import com.hotel.hotel_backend.repository.StockInRepository;
import com.hotel.hotel_backend.repository.StockOutRepository;
import com.hotel.hotel_backend.repository.PurchaseOrderRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class ReportService {

    private final InventoryRepository inventoryRepository;

    private final StockInRepository stockInRepository;

    private final StockOutRepository stockOutRepository;

    private final PurchaseOrderRepository purchaseOrderRepository;

    public ReportService(
            InventoryRepository inventoryRepository,
            StockInRepository stockInRepository,
            StockOutRepository stockOutRepository,
            PurchaseOrderRepository purchaseOrderRepository
    ) {

        this.inventoryRepository =
                inventoryRepository;

        this.stockInRepository =
                stockInRepository;

        this.stockOutRepository =
                stockOutRepository;

        this.purchaseOrderRepository =
                purchaseOrderRepository;
    }

    public Map<String, Object> getDashboardData() {

        Map<String, Object> data =
                new HashMap<>();

        data.put(
                "totalItems",
                inventoryRepository.count()
        );

        data.put(
                "totalStockIn",
                stockInRepository.count()
        );

        data.put(
                "totalStockOut",
                stockOutRepository.count()
        );

        data.put(
                "totalPurchaseOrders",
                purchaseOrderRepository.count()
        );

        return data;
    }
}