package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.Vendor;
import com.hotel.hotel_backend.repository.VendorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;

    public VendorService(VendorRepository vendorRepository) {
        this.vendorRepository = vendorRepository;
    }

    public List<Vendor> getAllVendors() {
        return vendorRepository.findAll();
    }

    public Vendor saveVendor(Vendor vendor) {
        return vendorRepository.save(vendor);
    }

    public void deleteVendor(Long id) {
        vendorRepository.deleteById(id);
    }

    public Vendor updateVendor(Long id, Vendor updatedVendor) {

        Vendor vendor = vendorRepository.findById(id)
                .orElseThrow();

        vendor.setVendorName(updatedVendor.getVendorName());
        vendor.setCategory(updatedVendor.getCategory());
        vendor.setContactPerson(updatedVendor.getContactPerson());
        vendor.setPhone(updatedVendor.getPhone());
        vendor.setEmail(updatedVendor.getEmail());
        vendor.setAddress(updatedVendor.getAddress());
        vendor.setGstNo(updatedVendor.getGstNo());
        vendor.setStatus(updatedVendor.getStatus());

        return vendorRepository.save(vendor);
    }

}
