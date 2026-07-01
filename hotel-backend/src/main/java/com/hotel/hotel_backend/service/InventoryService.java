package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.Inventory;
import com.hotel.hotel_backend.repository.InventoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    public InventoryService(
            InventoryRepository inventoryRepository) {

        this.inventoryRepository = inventoryRepository;
    }

    public List<Inventory> getAllItems() {

        return inventoryRepository.findAll();
    }

    public Inventory saveItem(
            Inventory inventory) {

        return inventoryRepository.save(inventory);
    }

    public void deleteItem(Long id) {

        inventoryRepository.deleteById(id);
    }

    public Inventory updateInventory(
            Long id,
            Inventory updatedInventory) {

        Inventory inventory =
                inventoryRepository
                        .findById(id)
                        .orElseThrow();

        inventory.setItemName(
                updatedInventory.getItemName());

        inventory.setCategory(
                updatedInventory.getCategory());

        inventory.setUnit(
                updatedInventory.getUnit());

        inventory.setCurrentStock(
                updatedInventory.getCurrentStock());

        inventory.setMinimumStock(
                updatedInventory.getMinimumStock());

        inventory.setUnitPrice(
                updatedInventory.getUnitPrice());

        return inventoryRepository.save(inventory);
    }
}