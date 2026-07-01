package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.StockIn;
import com.hotel.hotel_backend.repository.StockInRepository;
import org.springframework.stereotype.Service;

import java.util.List;

import com.hotel.hotel_backend.entity.Inventory;
import com.hotel.hotel_backend.repository.InventoryRepository;

@Service
public class StockInService {

    private final StockInRepository stockInRepository;
    private final InventoryRepository inventoryRepository;

public StockInService(
        StockInRepository stockInRepository,
        InventoryRepository inventoryRepository
) {

    this.stockInRepository =
            stockInRepository;

    this.inventoryRepository =
            inventoryRepository;
}

    public List<StockIn> getAllStockIn() {
        return stockInRepository.findAll();
    }

public StockIn saveStockIn(
        StockIn stockIn
) {

    StockIn savedStockIn =
            stockInRepository.save(stockIn);

    Inventory inventory =
            inventoryRepository.findAll()
                    .stream()
                    .filter(item ->
                            item.getItemName()
                                    .equalsIgnoreCase(
                                            stockIn.getItemName()
                                    )
                    )
                    .findFirst()
                    .orElse(null);

    if (inventory != null) {

        inventory.setCurrentStock(

                inventory.getCurrentStock()
                        + stockIn.getQuantity()

        );

        inventoryRepository.save(
                inventory
        );
    }

    return savedStockIn;
}

    public void deleteStockIn(
            Long id
    ) {
        stockInRepository.deleteById(id);
    }

    public StockIn updateStockIn(
        Long id,
        StockIn updatedStockIn
) {

    StockIn stockIn =
            stockInRepository.findById(id)
                    .orElseThrow();

    stockIn.setCategory(
            updatedStockIn.getCategory()
    );

    stockIn.setItemName(
            updatedStockIn.getItemName()
    );

    stockIn.setQuantity(
            updatedStockIn.getQuantity()
    );

    stockIn.setPurchaseRate(
            updatedStockIn.getPurchaseRate()
    );

    stockIn.setRemarks(
            updatedStockIn.getRemarks()
    );

    stockIn.setDate(
            updatedStockIn.getDate()
    );

    return stockInRepository.save(
            stockIn
    );
}

}