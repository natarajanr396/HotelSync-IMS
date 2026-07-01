package com.hotel.hotel_backend.repository;

import com.hotel.hotel_backend.entity.Vendor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VendorRepository extends JpaRepository<Vendor, Long> {
}