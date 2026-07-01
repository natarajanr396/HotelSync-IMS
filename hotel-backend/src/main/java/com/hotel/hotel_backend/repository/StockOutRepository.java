package com.hotel.hotel_backend.repository;

import com.hotel.hotel_backend.entity.StockOut;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface StockOutRepository extends JpaRepository<StockOut, Long> {

    long countByDate(LocalDate date);

    List<StockOut> findByDate(LocalDate date);

    List<StockOut> findByDateBetween(LocalDate startDate, LocalDate endDate);

}