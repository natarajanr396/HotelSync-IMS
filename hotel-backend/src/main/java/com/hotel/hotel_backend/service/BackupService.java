package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.repository.InventoryRepository;
import com.hotel.hotel_backend.repository.StockInRepository;
import com.hotel.hotel_backend.repository.StockOutRepository;
import com.hotel.hotel_backend.repository.VendorRepository;
import com.hotel.hotel_backend.repository.UserRepository;
import com.hotel.hotel_backend.repository.PurchaseOrderRepository;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class BackupService {

    private final InventoryRepository inventoryRepository;

    private final StockInRepository stockInRepository;

    private final StockOutRepository stockOutRepository;

    private final VendorRepository vendorRepository;

    private final UserRepository userRepository;

    private final PurchaseOrderRepository purchaseOrderRepository;

    public BackupService(

            InventoryRepository inventoryRepository,

            StockInRepository stockInRepository,

            StockOutRepository stockOutRepository,

            VendorRepository vendorRepository,

            UserRepository userRepository,

            PurchaseOrderRepository purchaseOrderRepository

    ) {

        this.inventoryRepository =
                inventoryRepository;

        this.stockInRepository =
                stockInRepository;

        this.stockOutRepository =
                stockOutRepository;

        this.vendorRepository =
                vendorRepository;

        this.userRepository =
                userRepository;

        this.purchaseOrderRepository =
                purchaseOrderRepository;
    }

    public Map<String, Object> exportBackup() {

        Map<String, Object> backup =
                new HashMap<>();

        backup.put(
                "inventory",
                inventoryRepository.findAll()
        );

        backup.put(
                "stockIn",
                stockInRepository.findAll()
        );

        backup.put(
                "stockOut",
                stockOutRepository.findAll()
        );

        backup.put(
                "vendors",
                vendorRepository.findAll()
        );

        backup.put(
                "users",
                userRepository.findAll()
        );

        backup.put(
                "purchaseOrders",
                purchaseOrderRepository.findAll()
        );

        return backup;
    }
}