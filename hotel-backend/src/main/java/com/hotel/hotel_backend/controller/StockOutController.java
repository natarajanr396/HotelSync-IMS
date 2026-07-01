package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.entity.StockOut;
import com.hotel.hotel_backend.service.StockOutService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/stockout")
@CrossOrigin("*")
public class StockOutController {

    private final StockOutService stockOutService;

    public StockOutController(
            StockOutService stockOutService
    ) {
        this.stockOutService = stockOutService;
    }

    @GetMapping
    public List<StockOut> getAllStockOut() {
        return stockOutService.getAllStockOut();
    }

    @PostMapping
    public StockOut createStockOut(
            @RequestBody StockOut stockOut
    ) {
        return stockOutService.saveStockOut(
                stockOut
        );
    }

    @DeleteMapping("/{id}")
    public void deleteStockOut(
            @PathVariable Long id
    ) {
        stockOutService.deleteStockOut(id);
    }
}