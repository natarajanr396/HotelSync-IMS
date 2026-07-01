package com.hotel.hotel_backend.repository;

import com.hotel.hotel_backend.entity.StockIn;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;

public interface StockInRepository extends JpaRepository<StockIn, Long> {

    long countByDate(LocalDate date);

}