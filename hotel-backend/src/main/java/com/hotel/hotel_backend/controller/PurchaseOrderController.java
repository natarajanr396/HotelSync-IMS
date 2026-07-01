package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.entity.PurchaseOrder;
import com.hotel.hotel_backend.service.PurchaseOrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/purchaseorders")
@CrossOrigin("*")
public class PurchaseOrderController {

    private final PurchaseOrderService purchaseOrderService;

    public PurchaseOrderController(
            PurchaseOrderService purchaseOrderService
    ) {
        this.purchaseOrderService =
                purchaseOrderService;
    }

    @GetMapping
    public List<PurchaseOrder> getAllPurchaseOrders() {

        return purchaseOrderService
                .getAllPurchaseOrders();

    }

    @PutMapping("/{id}")
    public PurchaseOrder updatePurchaseOrder(
        @PathVariable Long id,
        @RequestBody PurchaseOrder purchaseOrder
    ) {
        purchaseOrder.setId(id);
        return purchaseOrderService.updatePurchaseOrder(purchaseOrder);

}

    @PostMapping
    public PurchaseOrder createPurchaseOrder(
            @RequestBody PurchaseOrder purchaseOrder
    ) {

        return purchaseOrderService
                .savePurchaseOrder(
                        purchaseOrder
                );

    }

    @DeleteMapping("/{id}")
    public void deletePurchaseOrder(
            @PathVariable Long id
    ) {

        purchaseOrderService
                .deletePurchaseOrder(id);

    }
}

