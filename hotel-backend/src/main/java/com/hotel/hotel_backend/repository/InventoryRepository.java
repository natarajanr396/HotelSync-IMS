package com.hotel.hotel_backend.repository;

import com.hotel.hotel_backend.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryRepository extends JpaRepository<Inventory, Long> {

}