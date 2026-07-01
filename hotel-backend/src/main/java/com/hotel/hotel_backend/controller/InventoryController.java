package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.entity.Inventory;
import com.hotel.hotel_backend.service.InventoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inventory")
@CrossOrigin("*")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(
            InventoryService inventoryService) {

        this.inventoryService = inventoryService;
    }

    @GetMapping
    public List<Inventory> getAllItems() {

        return inventoryService.getAllItems();
    }

    @PostMapping
    public Inventory createItem(
            @RequestBody Inventory inventory) {

        return inventoryService.saveItem(inventory);
    }

    @PutMapping("/{id}")
    public Inventory updateInventory(
            @PathVariable Long id,
            @RequestBody Inventory updatedInventory) {

        return inventoryService.updateInventory(
                id,
                updatedInventory);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(
            @PathVariable Long id) {

        inventoryService.deleteItem(id);
    }
}