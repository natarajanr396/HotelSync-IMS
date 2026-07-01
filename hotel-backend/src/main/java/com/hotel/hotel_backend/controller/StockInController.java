package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.entity.StockIn;
import com.hotel.hotel_backend.service.StockInService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/stockin")
@CrossOrigin("*")
public class StockInController {

    private final StockInService stockInService;

    public StockInController(
            StockInService stockInService
    ) {
        this.stockInService =
                stockInService;
    }

    @GetMapping
    public List<StockIn> getAllStockIn() {
        return stockInService.getAllStockIn();
    }

    @PostMapping
    public StockIn createStockIn(
            @RequestBody StockIn stockIn
    ) {
        return stockInService.saveStockIn(
                stockIn
        );
    }

    @DeleteMapping("/{id}")
    public void deleteStockIn(
            @PathVariable Long id
    ) {
        stockInService.deleteStockIn(id);
    }

    @PutMapping("/{id}")
    public StockIn updateStockIn(
        @PathVariable Long id,
        @RequestBody StockIn stockIn
    ) {

    return stockInService.updateStockIn(
            id,
            stockIn
    );
   }

}