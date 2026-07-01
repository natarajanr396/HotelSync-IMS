package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.Inventory;
import com.hotel.hotel_backend.entity.StockOut;
import com.hotel.hotel_backend.repository.InventoryRepository;
import com.hotel.hotel_backend.repository.StockOutRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StockOutService {

    private final StockOutRepository stockOutRepository;
    private final InventoryRepository inventoryRepository;

    public StockOutService(
            StockOutRepository stockOutRepository,
            InventoryRepository inventoryRepository
    ) {
        this.stockOutRepository = stockOutRepository;
        this.inventoryRepository = inventoryRepository;
    }

    public List<StockOut> getAllStockOut() {
        return stockOutRepository.findAll();
    }

    public StockOut saveStockOut(
            StockOut stockOut
    ) {

        StockOut savedStockOut =
                stockOutRepository.save(stockOut);

        Inventory inventory =
                inventoryRepository.findAll()
                        .stream()
                        .filter(item ->
                                item.getItemName()
                                        .equalsIgnoreCase(
                                                stockOut.getItemName()
                                        )
                        )
                        .findFirst()
                        .orElse(null);

        if (inventory != null) {

            inventory.setCurrentStock(

                    inventory.getCurrentStock()
                            - stockOut.getQuantity()

            );

            inventoryRepository.save(
                    inventory
            );
        }

        return savedStockOut;
    }

    public void deleteStockOut(
            Long id
    ) {
        stockOutRepository.deleteById(id);
    }
}