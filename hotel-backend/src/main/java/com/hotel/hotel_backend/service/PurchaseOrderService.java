package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.PurchaseOrder;
import com.hotel.hotel_backend.entity.PurchaseOrderItem;
import com.hotel.hotel_backend.repository.PurchaseOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class PurchaseOrderService {

    private final PurchaseOrderRepository purchaseOrderRepository;

    public PurchaseOrderService(
            PurchaseOrderRepository purchaseOrderRepository
    ) {
        this.purchaseOrderRepository = purchaseOrderRepository;
    }

    /* =========================
       GET ALL PURCHASE ORDERS
    ========================= */
    public List<PurchaseOrder> getAllPurchaseOrders() {
        return purchaseOrderRepository.findAll();
    }

    /* =========================
       CREATE PURCHASE ORDER
    ========================= */
    public PurchaseOrder savePurchaseOrder(
            PurchaseOrder purchaseOrder
    ) {
        if (purchaseOrder.getCreatedDate() == null) {
            purchaseOrder.setCreatedDate(
                    LocalDate.now()
            );
        }
        return purchaseOrderRepository.save(purchaseOrder);
    }

    /* =========================
       UPDATE PURCHASE ORDER
    ========================= */
@Transactional
public PurchaseOrder updatePurchaseOrder(PurchaseOrder purchaseOrder) {
    PurchaseOrder existing = purchaseOrderRepository.findById(purchaseOrder.getId())
            .orElseThrow(() -> new RuntimeException("Purchase Order Not Found"));

    existing.setPoNumber(purchaseOrder.getPoNumber());
    existing.setCategory(purchaseOrder.getCategory());
    existing.setStatus(purchaseOrder.getStatus());
    existing.setVendor(purchaseOrder.getVendor());
    existing.setApprovedBy(purchaseOrder.getApprovedBy());
    existing.setRemarks(purchaseOrder.getRemarks());

    if (purchaseOrder.getItems() != null) {
        if (existing.getItems() == null) {
            existing.setItems(new ArrayList<>());
        }

        for (PurchaseOrderItem incomingItem : purchaseOrder.getItems()) {
            PurchaseOrderItem matchedItem = findMatchingItem(
                    existing.getItems(),
                    incomingItem
            );

            if (matchedItem != null) {
                matchedItem.setCurrentStock(incomingItem.getCurrentStock());
                matchedItem.setRequirement(incomingItem.getRequirement());
                matchedItem.setApprovedQty(incomingItem.getApprovedQty());
            } else {
                PurchaseOrderItem newItem = new PurchaseOrderItem();
                newItem.setItemName(incomingItem.getItemName());
                newItem.setCurrentStock(incomingItem.getCurrentStock());
                newItem.setRequirement(incomingItem.getRequirement());
                newItem.setApprovedQty(incomingItem.getApprovedQty());
                existing.getItems().add(newItem);
            }
        }

        existing.getItems().removeIf(existingItem ->
                purchaseOrder.getItems().stream()
                        .noneMatch(incomingItem -> itemsMatch(existingItem, incomingItem))
        );
    }

    return purchaseOrderRepository.save(existing);
}

private PurchaseOrderItem findMatchingItem(
        List<PurchaseOrderItem> existingItems,
        PurchaseOrderItem incomingItem
) {
    if (incomingItem.getId() != null) {
        PurchaseOrderItem byId = existingItems.stream()
                .filter(existingItem -> incomingItem.getId().equals(existingItem.getId()))
                .findFirst()
                .orElse(null);
        if (byId != null) {
            return byId;
        }
    }

    if (incomingItem.getItemName() != null) {
        return existingItems.stream()
                .filter(existingItem -> Objects.equals(
                        existingItem.getItemName(),
                        incomingItem.getItemName()
                ))
                .findFirst()
                .orElse(null);
    }

    return null;
}

private boolean itemsMatch(
        PurchaseOrderItem existingItem,
        PurchaseOrderItem incomingItem
) {
    if (incomingItem.getId() != null
            && existingItem.getId() != null
            && incomingItem.getId().equals(existingItem.getId())) {
        return true;
    }

    return incomingItem.getItemName() != null
            && Objects.equals(existingItem.getItemName(), incomingItem.getItemName());
}
    /* =========================
       DELETE PURCHASE ORDER
    ========================= */
    public void deletePurchaseOrder(
            Long id
    ) {
        purchaseOrderRepository.deleteById(id);
    }
}

